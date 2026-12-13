import json
import math
import os
import re
from collections import defaultdict
from datetime import datetime
from urllib.parse import urlparse

from docx import Document
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls, qn
from docx.shared import Inches, Pt, RGBColor

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW_JSON_PATH = os.path.join(ROOT_DIR, "audit", "audit-raw-data.json")
MD_OUT_PATH = os.path.join(ROOT_DIR, "Developer-Audit-Report.md")
DOCX_OUT_PATH = os.path.join(ROOT_DIR, "Developer-Audit-Report.docx")

SEVERITY_ORDER = {"Critical": 0, "High": 1, "Medium": 2}


def percentile(values, pct):
    clean = sorted(v for v in values if v is not None)
    if not clean:
        return 0.0
    if len(clean) == 1:
        return float(clean[0])
    k = (len(clean) - 1) * (pct / 100.0)
    f = math.floor(k)
    c = math.ceil(k)
    if f == c:
        return float(clean[int(k)])
    return float(clean[f] * (c - k) + clean[c] * (k - f))


def normalize_asset(asset_str):
    if not asset_str.startswith("http"):
        return asset_str
    parsed = urlparse(asset_str)
    path = parsed.path or "/"
    # Collapse numeric IDs in API paths for clean root-cause grouping
    path = re.sub(r"/\d+(?=/|$)", "/{id}", path)
    return f"{parsed.netloc}{path}"


def extract_numeric_ms_or_kb(measured_str):
    m = re.search(r"([0-9]+(?:\.[0-9]+)?)\s*(ms|KB|MB)", measured_str or "")
    if not m:
        return None
    val = float(m.group(1))
    unit = m.group(2)
    if unit == "MB":
        return val * 1024.0
    return val


def recommend_fix(category, asset, sample_measured):
    if category == "Failed or Erroring Requests":
        return (
            "Fix failing API endpoint or missing static asset (HTTP 4xx/5xx); "
            "verify backend route, auth token handling, and error boundaries."
        )
    if category == "Slow Backend / API Latency":
        if "TTFB" in sample_measured:
            return (
                "Optimize initial HTML document response (enable edge/CDN caching or "
                "HTTP/2 server push/compression, and reduce server-side TTFB < 800 ms)."
            )
        return (
            "Optimize slow API query (add DB indexes, eager-load relations, paginate "
            "large payloads, or cache lookup endpoints < 500 ms)."
        )
    if category == "Slow Page Rendering":
        if "First Contentful Paint" in sample_measured:
            return (
                "Code-split the React bundle with React.lazy/Suspense, inline critical CSS, "
                "and defer non-essential startup scripts to bring FCP <= 1.8 s."
            )
        return (
            "Reduce initial JS execution and waterfall API calls on route mount; parallelize "
            "independent API fetches and lazy-load secondary widgets to reach <= 3.0 s."
        )
    if category == "Heavy or Unoptimized Assets":
        if "Uncompressed" in sample_measured:
            return (
                "Enable Brotli (`br`) and gzip compression at Nginx/CDN for all JS, CSS, "
                "JSON, and SVG responses."
            )
        if "Cache-Control" in sample_measured:
            return (
                "Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed "
                "JS/CSS/font/image assets."
            )
        return (
            "Split oversized JS/CSS/image bundles (< 500 KB per asset) via route-based "
            "code splitting, tree-shaking, and WebP/AVIF image compression."
        )
    if category == "Render-Blocking Resources":
        return (
            "Add `defer` or `type=\"module\"` to head scripts and inline critical CSS / "
            "preload non-blocking stylesheets so initial paint is not delayed."
        )
    return "Investigate and optimize resource delivery."


def group_issues(pages):
    groups = defaultdict(
        lambda: {
            "severity": "Medium",
            "category": "",
            "asset_key": "",
            "sample_asset": "",
            "target": "",
            "urls": set(),
            "screens": [],
            "measured_samples": [],
            "numeric_vals": [],
            "occurrences": 0,
        }
    )

    for p in pages:
        for iss in p.get("issues", []):
            asset_key = normalize_asset(iss["asset"])
            key = (iss["category"], asset_key, iss["target"])
            g = groups[key]
            g["category"] = iss["category"]
            g["asset_key"] = asset_key
            if not g["sample_asset"]:
                g["sample_asset"] = iss["asset"]
            g["target"] = iss["target"]
            if SEVERITY_ORDER[iss["severity"]] < SEVERITY_ORDER[g["severity"]]:
                g["severity"] = iss["severity"]
            g["urls"].add(p["url"])
            g["screens"].append((p["navigation"]["effectiveFullLoadMs"], p["screenId"], p["url"]))
            g["measured_samples"].append(iss["measured"])
            num_val = extract_numeric_ms_or_kb(iss["measured"])
            if num_val is not None:
                g["numeric_vals"].append(num_val)
            g["occurrences"] += 1

    grouped = []
    for g in groups.values():
        g["screens"].sort(reverse=True)
        unique_urls = len(g["urls"])
        if unique_urls <= 3:
            affected_str = ", ".join(sorted(g["urls"]))
        else:
            top_examples = ", ".join(s[2] for s in g["screens"][:3])
            affected_str = f"{unique_urls} URLs (slowest: {top_examples})"

        if g["numeric_vals"]:
            med = percentile(g["numeric_vals"], 50)
            mx = max(g["numeric_vals"])
            unit = "KB" if "KB" in g["measured_samples"][0] else "ms"
            measured_summary = f"median {med:.1f} {unit}, max {mx:.1f} {unit} (e.g. {g['measured_samples'][0]})"
        else:
            measured_summary = g["measured_samples"][0]

        grouped.append(
            {
                "severity": g["severity"],
                "category": g["category"],
                "affected_urls_count": unique_urls,
                "affected_urls": affected_str,
                "asset": g["asset_key"],
                "measured": measured_summary,
                "target": g["target"],
                "occurrences": g["occurrences"],
                "fix": recommend_fix(g["category"], g["asset_key"], g["measured_samples"][0]),
            }
        )

    grouped.sort(
        key=lambda x: (
            SEVERITY_ORDER[x["severity"]],
            -x["affected_urls_count"],
            -x["occurrences"],
            x["category"],
        )
    )
    for idx, item in enumerate(grouped, start=1):
        item["id"] = f"PERF-{idx:03d}"
    return grouped


def build_summary(data):
    pages = data.get("pages", [])
    grouped = group_issues(pages)

    raw_sev = {"Critical": 0, "High": 0, "Medium": 0}
    grp_sev = {"Critical": 0, "High": 0, "Medium": 0}
    for p in pages:
        for iss in p.get("issues", []):
            raw_sev[iss["severity"]] = raw_sev.get(iss["severity"], 0) + 1
    for g in grouped:
        grp_sev[g["severity"]] = grp_sev.get(g["severity"], 0) + 1

    ttfb_vals = [p["navigation"]["ttfbMs"] for p in pages]
    fcp_vals = [p["navigation"]["fcpMs"] for p in pages if p["navigation"]["fcpMs"] is not None]
    onload_vals = [p["navigation"]["loadEventEndMs"] for p in pages]
    full_vals = [p["navigation"]["effectiveFullLoadMs"] for p in pages]
    weight_vals = [p["navigation"]["totalPageWeightKB"] for p in pages]

    stats = {
        "total_urls": len(pages),
        "raw_sev": raw_sev,
        "grp_sev": grp_sev,
        "total_raw_issues": sum(raw_sev.values()),
        "total_grouped_issues": len(grouped),
        "ttfb_p50": percentile(ttfb_vals, 50),
        "ttfb_p95": percentile(ttfb_vals, 95),
        "fcp_p50": percentile(fcp_vals, 50),
        "fcp_p95": percentile(fcp_vals, 95),
        "onload_p50": percentile(onload_vals, 50),
        "onload_p95": percentile(onload_vals, 95),
        "full_p50": percentile(full_vals, 50),
        "full_p95": percentile(full_vals, 95),
        "weight_p50": percentile(weight_vals, 50),
        "weight_p95": percentile(weight_vals, 95),
        "top_bottlenecks": grouped[:5],
    }
    return stats, grouped


def write_markdown(data, stats, grouped):
    pages = data.get("pages", [])
    lines = [
        "# LBSCS Beta 2.0 — Developer Performance Audit Report",
        "",
        f"- **Generated:** {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}",
        f"- **Crawl Mode:** {data.get('cacheMode', 'cold-cache')} | **Viewport:** {data.get('viewport', '1440x900')}",
        "",
        "## Section 1 — Performance Executive Summary",
        "",
        f"- **Total URLs Tested:** {stats['total_urls']}",
        f"- **Unique Root-Cause Issues:** {stats['total_grouped_issues']} "
        f"(Critical: {stats['grp_sev']['Critical']}, High: {stats['grp_sev']['High']}, Medium: {stats['grp_sev']['Medium']})",
        f"- **Total Screen-Level Violations:** {stats['total_raw_issues']} "
        f"(Critical: {stats['raw_sev']['Critical']}, High: {stats['raw_sev']['High']}, Medium: {stats['raw_sev']['Medium']})",
        "",
        "| Metric | Median (p50) | p95 | Target Threshold |",
        "|---|---:|---:|---|",
        f"| TTFB | {stats['ttfb_p50']:.1f} ms | {stats['ttfb_p95']:.1f} ms | <= 800 ms |",
        f"| First Contentful Paint (FCP) | {stats['fcp_p50']:.1f} ms | {stats['fcp_p95']:.1f} ms | <= 1800 ms |",
        f"| DOM `loadEventEnd` | {stats['onload_p50']:.1f} ms | {stats['onload_p95']:.1f} ms | — |",
        f"| Effective Full Load (`networkidle`) | {stats['full_p50']:.1f} ms | {stats['full_p95']:.1f} ms | <= 3000 ms |",
        f"| Total Page Weight | {stats['weight_p50']:.1f} KB | {stats['weight_p95']:.1f} KB | <= 500 KB/asset |",
        "",
        "### Top Systemic Bottlenecks",
    ]
    for b in stats["top_bottlenecks"]:
        lines.append(
            f"- **[{b['severity']}] {b['category']}** — `{b['asset']}` "
            f"({b['affected_urls_count']} URLs, {b['measured']})"
        )

    lines += [
        "",
        "## Section 2 — URL Performance Benchmark Table (Slowest to Fastest)",
        "",
        "| Rank | Screen | Module | URL | TTFB (ms) | FCP (ms) | Full Load (ms) | Weight (KB) | Issues |",
        "|---:|---|---|---|---:|---:|---:|---:|---:|",
    ]
    for idx, p in enumerate(pages, start=1):
        nav = p["navigation"]
        fcp = f"{nav['fcpMs']:.1f}" if nav["fcpMs"] is not None else "N/A"
        lines.append(
            f"| {idx} | {p['screenId']} ({p['screenName']}) | {p['module']} | {p['url']} | "
            f"{nav['ttfbMs']:.1f} | {fcp} | {nav['effectiveFullLoadMs']:.1f} | "
            f"{nav['totalPageWeightKB']:.1f} | {len(p['issues'])} |"
        )

    lines += [
        "",
        "## Section 3 — Prioritized Performance Issue Log",
        "",
        "| ID | Severity | Category | Affected URL(s) | Offending Asset / Endpoint | Measured vs. Target | Recommended Engineering Fix |",
        "|---|---|---|---|---|---|---|",
    ]
    for g in grouped:
        lines.append(
            f"| {g['id']} | {g['severity']} | {g['category']} | {g['affected_urls']} | "
            f"`{g['asset']}` | {g['measured']} (target: {g['target']}) | {g['fix']} |"
        )

    lines += [
        "",
        "## Section 4 — Trace, Raw Data & DOM Signal Appendix",
        "",
        "- **Raw CSV:** `audit/audit-raw-data.csv`",
        "- **Raw JSON:** `audit/audit-raw-data.json`",
        "- **Screenshots Directory:** `audit/screenshots/` (`164` viewport + full-page PNGs)",
        "- **Playwright Traces (5 Slowest URLs):**",
    ]
    for p in pages[:5]:
        tf = p.get("traceFile") or "(not captured)"
        lines.append(f"  - `{tf}` — {p['screenId']} ({p['screenName']}, {p['navigation']['effectiveFullLoadMs']:.1f} ms)")

    lines += [
        "",
        "### Objective DOM Signals Reference (For UI/UX Pass)",
        "",
        "| Screen | Overflow | Broken Imgs | Missing Alt | Targets <36px | Missing Title | Missing H1 | Viewport Shot |",
        "|---|---|---:|---:|---:|---|---|---|",
    ]
    for p in pages:
        d = p["dom"]
        lines.append(
            f"| {p['screenId']} ({p['screenName']}) | {d['horizontalOverflow']} | "
            f"{d['brokenImagesCount']} | {d['missingAltCount']} | {d['smallTargetsCount']} | "
            f"{d['missingTitle']} | {d['missingH1']} | `{p['viewportScreenshot']}` |"
        )

    with open(MD_OUT_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def set_cell_shading(cell, fill_hex):
    tcPr = cell._tc.get_or_add_tcPr()
    shd = parse_xml(f'<w:shd {nsdecls("w")} w:fill="{fill_hex}"/>')
    tcPr.append(shd)


def set_table_borders(table):
    tblPr = table._tbl.tblPr
    borders = parse_xml(
        f'<w:tblBorders {nsdecls("w")}>'
        '<w:top w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        '<w:left w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        '<w:bottom w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        '<w:right w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        '<w:insideH w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        '<w:insideV w:val="single" w:sz="4" w:space="0" w:color="D0D7DE"/>'
        "</w:tblBorders>"
    )
    tblPr.append(borders)


def add_styled_table(doc, headers, rows, font_size=8.5):
    table = doc.add_table(rows=1 + len(rows), cols=len(headers))
    table.alignment = WD_TABLE_ALIGNMENT.CENTER
    set_table_borders(table)

    hdr_cells = table.rows[0].cells
    trPr = table.rows[0]._tr.get_or_add_trPr()
    trPr.append(OxmlElement("w:tblHeader"))
    for i, h in enumerate(headers):
        hdr_cells[i].text = str(h)
        set_cell_shading(hdr_cells[i], "1F2937")
        for p in hdr_cells[i].paragraphs:
            for run in p.runs:
                run.bold = True
                run.font.size = Pt(font_size)
                run.font.color.rgb = RGBColor(255, 255, 255)

    for r_idx, row in enumerate(rows):
        cells = table.rows[r_idx + 1].cells
        bg = "F8FAFC" if r_idx % 2 == 1 else "FFFFFF"
        for c_idx, val in enumerate(row):
            cells[c_idx].text = str(val)
            set_cell_shading(cells[c_idx], bg)
            for p in cells[c_idx].paragraphs:
                for run in p.runs:
                    run.font.size = Pt(font_size)
                    if str(val) == "Critical":
                        run.bold = True
                        run.font.color.rgb = RGBColor(185, 28, 28)
                    elif str(val) == "High":
                        run.bold = True
                        run.font.color.rgb = RGBColor(194, 65, 12)
                    elif str(val) == "Medium":
                        run.bold = True
                        run.font.color.rgb = RGBColor(161, 98, 7)
    return table


def write_docx(data, stats, grouped):
    pages = data.get("pages", [])
    doc = Document()

    for section in doc.sections:
        section.top_margin = Inches(0.6)
        section.bottom_margin = Inches(0.6)
        section.left_margin = Inches(0.6)
        section.right_margin = Inches(0.6)

    title = doc.add_heading("LBSCS Beta 2.0 — Developer Performance Audit Report", level=0)
    title.runs[0].font.color.rgb = RGBColor(15, 23, 42)
    meta = doc.add_paragraph(
        f"Generated: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')} | "
        f"Crawl Mode: {data.get('cacheMode', 'cold-cache')} | Viewport: {data.get('viewport', '1440x900')}"
    )
    meta.runs[0].font.size = Pt(9.5)

    doc.add_heading("Section 1 — Performance Executive Summary", level=1)
    bullets = [
        f"Total URLs Tested: {stats['total_urls']}",
        f"Unique Root-Cause Issues: {stats['total_grouped_issues']} "
        f"(Critical: {stats['grp_sev']['Critical']}, High: {stats['grp_sev']['High']}, Medium: {stats['grp_sev']['Medium']})",
        f"Total Screen-Level Violations: {stats['total_raw_issues']} "
        f"(Critical: {stats['raw_sev']['Critical']}, High: {stats['raw_sev']['High']}, Medium: {stats['raw_sev']['Medium']})",
    ]
    for b in bullets:
        doc.add_paragraph(b, style="List Bullet")

    add_styled_table(
        doc,
        ["Metric", "Median (p50)", "p95", "Target Threshold"],
        [
            ["TTFB", f"{stats['ttfb_p50']:.1f} ms", f"{stats['ttfb_p95']:.1f} ms", "<= 800 ms"],
            ["First Contentful Paint (FCP)", f"{stats['fcp_p50']:.1f} ms", f"{stats['fcp_p95']:.1f} ms", "<= 1800 ms"],
            ["DOM loadEventEnd", f"{stats['onload_p50']:.1f} ms", f"{stats['onload_p95']:.1f} ms", "—"],
            ["Effective Full Load (networkidle)", f"{stats['full_p50']:.1f} ms", f"{stats['full_p95']:.1f} ms", "<= 3000 ms"],
            ["Total Page Weight", f"{stats['weight_p50']:.1f} KB", f"{stats['weight_p95']:.1f} KB", "<= 500 KB/asset"],
        ],
        font_size=9,
    )

    doc.add_heading("Top Systemic Bottlenecks", level=2)
    for b in stats["top_bottlenecks"]:
        doc.add_paragraph(
            f"[{b['severity']}] {b['category']} — {b['asset']} ({b['affected_urls_count']} URLs, {b['measured']})",
            style="List Bullet",
        )

    doc.add_heading("Section 2 — URL Performance Benchmark Table (Slowest to Fastest)", level=1)
    bench_rows = []
    for idx, p in enumerate(pages, start=1):
        nav = p["navigation"]
        fcp = f"{nav['fcpMs']:.1f}" if nav["fcpMs"] is not None else "N/A"
        bench_rows.append(
            [
                idx,
                f"{p['screenId']} ({p['screenName']})",
                p["module"],
                p["url"],
                f"{nav['ttfbMs']:.1f}",
                fcp,
                f"{nav['effectiveFullLoadMs']:.1f}",
                f"{nav['totalPageWeightKB']:.1f}",
                len(p["issues"]),
            ]
        )
    add_styled_table(
        doc,
        ["Rank", "Screen", "Module", "URL", "TTFB (ms)", "FCP (ms)", "Full Load (ms)", "Weight (KB)", "Issues"],
        bench_rows,
        font_size=7.5,
    )

    doc.add_heading("Section 3 — Prioritized Performance Issue Log", level=1)
    issue_rows = [
        [
            g["id"],
            g["severity"],
            g["category"],
            g["affected_urls"],
            g["asset"],
            f"{g['measured']} (target: {g['target']})",
            g["fix"],
        ]
        for g in grouped
    ]
    add_styled_table(
        doc,
        ["ID", "Severity", "Category", "Affected URL(s)", "Offending Asset / Endpoint", "Measured vs. Target", "Recommended Fix"],
        issue_rows,
        font_size=7.5,
    )

    doc.add_heading("Section 4 — Trace, Raw Data & DOM Signal Appendix", level=1)
    for line in [
        "Raw CSV: audit/audit-raw-data.csv",
        "Raw JSON: audit/audit-raw-data.json",
        "Screenshots Directory: audit/screenshots/ (viewport + full-page PNGs)",
    ]:
        doc.add_paragraph(line, style="List Bullet")

    doc.add_heading("Playwright Traces (5 Slowest URLs)", level=2)
    for p in pages[:5]:
        tf = p.get("traceFile") or "(not captured)"
        doc.add_paragraph(
            f"{tf} — {p['screenId']} ({p['screenName']}, {p['navigation']['effectiveFullLoadMs']:.1f} ms)",
            style="List Bullet",
        )

    doc.add_heading("Objective DOM Signals Reference (For UI/UX Pass)", level=2)
    dom_rows = [
        [
            f"{p['screenId']} ({p['screenName']})",
            str(p["dom"]["horizontalOverflow"]),
            p["dom"]["brokenImagesCount"],
            p["dom"]["missingAltCount"],
            p["dom"]["smallTargetsCount"],
            str(p["dom"]["missingTitle"]),
            str(p["dom"]["missingH1"]),
            p["viewportScreenshot"],
        ]
        for p in pages
    ]
    add_styled_table(
        doc,
        ["Screen", "Overflow", "Broken Imgs", "Missing Alt", "Targets <36px", "Missing Title", "Missing H1", "Viewport Shot"],
        dom_rows,
        font_size=7.5,
    )

    doc.save(DOCX_OUT_PATH)


def main():
    if not os.path.exists(RAW_JSON_PATH):
        raise FileNotFoundError(f"Missing raw audit JSON at {RAW_JSON_PATH}. Run run-performance-audit.js first.")
    with open(RAW_JSON_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)
    stats, grouped = build_summary(data)
    write_markdown(data, stats, grouped)
    write_docx(data, stats, grouped)
    print(f"Generated:\n  {MD_OUT_PATH}\n  {DOCX_OUT_PATH}")


if __name__ == "__main__":
    main()

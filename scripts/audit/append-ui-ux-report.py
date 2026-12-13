import json
import math
import os
import shutil
from collections import Counter, defaultdict

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.oxml import OxmlElement, parse_xml
from docx.oxml.ns import nsdecls
from docx.shared import Inches, Pt, RGBColor
from PIL import Image

ROOT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
RAW_JSON_PATH = os.path.join(ROOT_DIR, "audit", "audit-raw-data.json")
UI_UX_JSON_PATH = os.path.join(ROOT_DIR, "audit", "ui-ux-audit-data.json")
THUMB_DIR = os.path.join(ROOT_DIR, "audit", ".thumbnails")
DOCX_PATH = os.path.join(ROOT_DIR, "Developer-Audit-Report.docx")
BACKUP_DOCX_PATH = os.path.join(ROOT_DIR, "Developer-Audit-Report.backup.docx")
MD_PATH = os.path.join(ROOT_DIR, "Developer-Audit-Report.md")

ALL_CATEGORIES = [
    "Alignment",
    "Spacing",
    "Spelling/Copy",
    "Truncation/Overflow",
    "Visual/Media",
    "Accessibility",
]
SEV_ORDER = {"Critical": 0, "High": 1, "Medium": 2, "Low": 3}


def round_half(val):
    return round(float(val) * 2.0) / 2.0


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


def add_styled_table(doc, headers, rows, font_size=8.0):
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
                    sval = str(val)
                    if sval == "Critical":
                        run.bold = True
                        run.font.color.rgb = RGBColor(185, 28, 28)
                    elif sval == "High":
                        run.bold = True
                        run.font.color.rgb = RGBColor(194, 65, 12)
                    elif sval == "Medium":
                        run.bold = True
                        run.font.color.rgb = RGBColor(161, 98, 7)
                    elif sval == "Low":
                        run.bold = True
                        run.font.color.rgb = RGBColor(37, 99, 235)
    return table


def make_thumbnail(src_rel, screen_id):
    os.makedirs(THUMB_DIR, exist_ok=True)
    src_abs = os.path.join(ROOT_DIR, src_rel)
    out_abs = os.path.join(THUMB_DIR, f"{screen_id}-thumb.png")
    with Image.open(src_abs) as im:
        resized = im.resize((960, 600), Image.Resampling.LANCZOS)
        resized.save(out_abs, format="PNG", optimize=True)
    return out_abs


def prepare_records(raw_data, ui_data):
    raw_by_id = {p["screenId"]: p for p in raw_data["pages"]}
    records = []
    for s in ui_data["screens"]:
        sid = s["screenId"]
        raw = raw_by_id[sid]
        sc = s["scores"]
        norm_scores = {
            "alignment": round_half(sc["alignment"]),
            "spacing": round_half(sc["spacing"]),
            "copy": round_half(sc["copy"]),
            "visual": round_half(sc["visual"]),
            "accessibility": round_half(sc["accessibility"]),
        }
        total = round(sum(norm_scores.values()), 1)
        defects = sorted(
            s.get("defects", []),
            key=lambda d: (SEV_ORDER.get(d["severity"], 9), d["category"]),
        )
        crit_high = sum(1 for d in defects if d["severity"] in ("Critical", "High"))
        present_cats = {d["category"] for d in defects}
        clean_cats = [c for c in ALL_CATEGORIES if c not in present_cats]

        records.append({
            "screenId": sid,
            "index": raw["index"],
            "module": raw["module"],
            "screenName": raw["screenName"],
            "url": raw["url"],
            "viewportScreenshot": raw["viewportScreenshot"],
            "fullScreenshot": raw["fullScreenshot"],
            "dom": raw["dom"],
            "scores": norm_scores,
            "totalScore": total,
            "defects": defects,
            "critHighCount": crit_high,
            "cleanCategories": clean_cats,
            "uxImprovements": s.get("uxImprovements", [])[:3],
        })

    # Order Section 6 from lowest UI/UX score to highest
    records.sort(key=lambda r: (r["totalScore"], -r["critHighCount"], -len(r["defects"]), r["index"]))
    return records


def build_global_checks(raw_pages, records):
    total_screens = len(records)
    missing_h1 = sum(1 for p in raw_pages if p["dom"]["missingH1"])
    small_target_screens = sum(1 for p in raw_pages if p["dom"]["smallTargetsCount"] > 0)
    titles = Counter(p["dom"].get("title", "") for p in raw_pages)
    top_title, top_title_cnt = titles.most_common(1)[0] if titles else ("", 0)

    return [
        {
            "area": "Semantic Landmarks & Document Titles",
            "scope": f"{missing_h1}/{total_screens} screens missing <h1>; {top_title_cnt}/{total_screens} share static title '{top_title}'",
            "detail": "Every screen renders its page title as an <h4>/<h6> or typography heading rather than a semantic <h1>, and browser tab titles remain static ('Accozen' or generic app title) across routes.",
            "fix": "Render each screen's primary page header as a single <h1> and update document.title per route via React Router/Helmet.",
        },
        {
            "area": "Interactive Tap/Click Target Sizing (<36x36px)",
            "scope": f"{small_target_screens}/{total_screens} screens contain targets < 36x36px",
            "detail": "Shared top-bar hamburger/utility icons, table row action icon buttons, and inline '+'/'delete' icon buttons consistently measure below 36x36px (typically 24x24px to 32x32px).",
            "fix": "Set min-width: 36px; min-height: 36px (or MUI IconButton size='medium' with 8px padding) on header, table action, and form row icon buttons.",
        },
        {
            "area": "Top Navbar User Avatar & ORB-Blocked Media",
            "scope": "81/82 screens fail loading storage.googleapis.com/albumzen/ (net::ERR_BLOCKED_BY_ORB); avatar initials switch ('U' vs 'LR')",
            "detail": "Cross-origin company/user avatar requests fail with ERR_BLOCKED_BY_ORB in Chromium, falling back to generic initials ('U' on Inventory Stock vs 'LR' on other screens).",
            "fix": "Serve avatar/logo images with Cross-Origin-Resource-Policy: cross-origin (or proxy via same origin) and unify avatar fallback state across modules.",
        },
        {
            "area": "MUI DataGrid Column Clipping on List Screens (1440px)",
            "scope": "Shared across Inventory, Product & Services, Purchase, and Sales List screens",
            "detail": "At 1440px laptop width, wide DataGrid tables horizontally clip trailing columns (e.g., QUANTITY, Action menu, Grand Total) inside the grid scroll container without a clear visual scroll indicator.",
            "fix": "Enable sticky right-pinned Action columns, tighten cell padding, or set responsive flex/minWidth column definitions so primary columns and Actions stay visible at 1440px.",
        },
        {
            "area": "Form Label Casing, Spelling & Required Marker Consistency",
            "scope": "Shared across Sales, Purchase, and Product/Service Add/Edit forms",
            "detail": "Mixed label casing and phrasing appear across sibling forms ('Expiry date' vs 'Order Date *', 'Po Number' / 'Po Date' vs 'PO', 'Is Flatted Discount', 'DISC.AMOUNT' without space, 'Enter the Name' vs 'Name *').",
            "fix": "Standardize a shared label dictionary (Title Case, 'PO Number', 'Flat Discount', 'Disc. Amount') and consistent '* ' spacing across all form schemas.",
        },
        {
            "area": "List Toolbar & Action Button Styling",
            "scope": "Shared across List vs Add/Edit/View screens",
            "detail": "List screens mix green 'PRINT', blue '+ Add New', and unlabelled icon-only 'Columns' buttons with uneven vertical alignment next to Search popovers, while Add/Edit forms use 'BACK', 'RESET', and 'SAVE' with varying button widths.",
            "fix": "Adopt a single MUI button-height (36px/40px), gap (8px/12px), and color-role token system across List toolbars and Form footer action bars.",
        },
    ]


def compute_exec_stats(records):
    n = len(records)
    avg_score = sum(r["totalScore"] for r in records) / n
    scores_sorted = sorted(r["totalScore"] for r in records)
    median_score = scores_sorted[n // 2] if n % 2 else (scores_sorted[n // 2 - 1] + scores_sorted[n // 2]) / 2.0

    cat_counts = Counter()
    sev_counts = Counter()
    by_module = defaultdict(list)
    for r in records:
        by_module[r["module"]].append(r["totalScore"])
        for d in r["defects"]:
            cat_counts[d["category"]] += 1
            sev_counts[d["severity"]] += 1

    return {
        "n": n,
        "avg": avg_score,
        "median": median_score,
        "min": scores_sorted[0],
        "max": scores_sorted[-1],
        "cat_counts": cat_counts,
        "sev_counts": sev_counts,
        "total_defects": sum(cat_counts.values()),
        "module_avgs": {m: sum(v) / len(v) for m, v in sorted(by_module.items())},
        "lowest5": records[:5],
    }


def append_markdown(records, stats, global_checks):
    with open(MD_PATH, "r", encoding="utf-8") as f:
        existing_md = f.read()

    marker = "\n---\n\n## Section 5 — UI/UX & QA Executive Summary"
    if marker in existing_md:
        existing_md = existing_md.split(marker)[0].rstrip() + "\n"

    lines = [
        existing_md.rstrip(),
        "",
        "---",
        "",
        "## Section 5 — UI/UX & QA Executive Summary",
        "",
        f"- **Total Screens Audited:** {stats['n']} (`screen-01` to `screen-82`, viewport + full-page PNGs + DOM metrics)",
        f"- **Average UI/UX Score:** **{stats['avg']:.2f} / 10** (Median: {stats['median']:.1f} / 10 | Min: {stats['min']:.1f} | Max: {stats['max']:.1f})",
        f"- **Total Screen-Specific QA Defects:** {stats['total_defects']} "
        f"(Critical: {stats['sev_counts']['Critical']}, High: {stats['sev_counts']['High']}, "
        f"Medium: {stats['sev_counts']['Medium']}, Low: {stats['sev_counts']['Low']})",
        "- **Defects by Category:** "
        + ", ".join(f"{c}: {stats['cat_counts'][c]}" for c in ALL_CATEGORIES),
        "",
        "### Module Average Scores",
        "",
        "| Module | Screens | Average UI/UX Score (/10) |",
        "|---|---:|---:|",
    ]
    for mod, avg in stats["module_avgs"].items():
        cnt = sum(1 for r in records if r["module"] == mod)
        lines.append(f"| {mod} | {cnt} | {avg:.2f} |")

    lines += [
        "",
        "### Top 5 Lowest-Rated Screens",
        "",
        "| Rank | Screen | Module | Score (/10) | Defects | Primary Issues |",
        "|---:|---|---|---:|---:|---|",
    ]
    for idx, r in enumerate(stats["lowest5"], start=1):
        top_issue = r["defects"][0]["detail"][:90] if r["defects"] else "See DOM/layout notes"
        lines.append(
            f"| {idx} | {r['screenId']} ({r['screenName']}) | {r['module']} | "
            f"{r['totalScore']:.1f} | {len(r['defects'])} | {top_issue} |"
        )

    lines += [
        "",
        "### Global Cross-Screen QA Consistency Check",
        "",
        "| Area | Scope | Observed Pattern | Recommended Fix |",
        "|---|---|---|---|",
    ]
    for g in global_checks:
        lines.append(f"| {g['area']} | {g['scope']} | {g['detail']} | {g['fix']} |")

    lines += [
        "",
        "### Master 82-Screen QA & UI/UX Scorecard",
        "",
        "| Screen ID | Screen Name | Module | Align (/2) | Space (/2) | Copy (/2) | Visual (/2) | A11y (/2) | Overall (/10) | Defects |",
        "|---|---|---|---:|---:|---:|---:|---:|---:|---:|",
    ]
    for r in sorted(records, key=lambda x: x["index"]):
        sc = r["scores"]
        lines.append(
            f"| {r['screenId']} | {r['screenName']} | {r['module']} | "
            f"{sc['alignment']:.1f} | {sc['spacing']:.1f} | {sc['copy']:.1f} | "
            f"{sc['visual']:.1f} | {sc['accessibility']:.1f} | **{r['totalScore']:.1f}** | {len(r['defects'])} |"
        )

    lines += [
        "",
        "## Section 6 — Screen-by-Screen QA & UI/UX Review (Lowest Score to Highest Score)",
        "",
    ]
    for idx, r in enumerate(records, start=1):
        sc = r["scores"]
        d = r["dom"]
        lines += [
            f"### {idx}. {r['screenId']} — {r['screenName']} ({r['module']}) — **{r['totalScore']:.1f} / 10**",
            "",
            f"- **URL:** {r['url']}",
            f"- **Score Breakdown:** Alignment `{sc['alignment']:.1f}/2` | Spacing `{sc['spacing']:.1f}/2` | Copy `{sc['copy']:.1f}/2` | Visual `{sc['visual']:.1f}/2` | Accessibility `{sc['accessibility']:.1f}/2`",
            f"- **DOM Signals:** Overflow=`{d['horizontalOverflow']}` ({d['scrollWidth']}/{d['innerWidth']}px), BrokenImgs=`{d['brokenImagesCount']}`, MissingAlt=`{d['missingAltCount']}`, SmallTargets(<36px)=`{d['smallTargetsCount']}`, MissingTitle=`{d['missingTitle']}`, MissingH1=`{d['missingH1']}`",
            f"- **Screenshots:** ![{r['screenId']}]({r['viewportScreenshot']}) | Full-page: `{r['fullScreenshot']}`",
            "",
        ]
        if r["defects"]:
            lines += [
                "| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |",
                "|---|---|---|---|---|",
            ]
            for df in r["defects"]:
                lines.append(
                    f"| [{df['category']}] | {df['severity']} | {df['location']} | {df['detail']} | {df['fix']} |"
                )
            lines.append("")
        if r["cleanCategories"]:
            lines.append(f"- **Clean Categories (None detected):** {', '.join(r['cleanCategories'])}")
        lines.append("- **Scope for UX Improvement:**")
        for imp in r["uxImprovements"]:
            lines.append(f"  - {imp}")
        lines.append("")

    with open(MD_PATH, "w", encoding="utf-8") as f:
        f.write("\n".join(lines) + "\n")


def append_docx(records, stats, global_checks):
    if not os.path.exists(BACKUP_DOCX_PATH):
        shutil.copy2(DOCX_PATH, BACKUP_DOCX_PATH)

    # Always build from the untouched Sections 1-4 backup so re-runs stay clean & idempotent
    doc = Document(BACKUP_DOCX_PATH)
    doc.add_page_break()

    doc.add_heading("Section 5 — UI/UX & QA Executive Summary", level=1)
    for b in [
        f"Total Screens Audited: {stats['n']} (screen-01 to screen-82, viewport + full-page PNGs + DOM metrics)",
        f"Average UI/UX Score: {stats['avg']:.2f} / 10 (Median: {stats['median']:.1f} / 10 | Min: {stats['min']:.1f} | Max: {stats['max']:.1f})",
        f"Total Screen-Specific QA Defects: {stats['total_defects']} (Critical: {stats['sev_counts']['Critical']}, High: {stats['sev_counts']['High']}, Medium: {stats['sev_counts']['Medium']}, Low: {stats['sev_counts']['Low']})",
        "Defects by Category: " + ", ".join(f"{c}: {stats['cat_counts'][c]}" for c in ALL_CATEGORIES),
    ]:
        doc.add_paragraph(b, style="List Bullet")

    doc.add_heading("Module Average Scores", level=2)
    mod_rows = [
        [m, sum(1 for r in records if r["module"] == m), f"{avg:.2f} / 10"]
        for m, avg in stats["module_avgs"].items()
    ]
    add_styled_table(doc, ["Module", "Screens", "Average UI/UX Score"], mod_rows, font_size=8.5)

    doc.add_heading("Top 5 Lowest-Rated Screens", level=2)
    low_rows = [
        [
            idx,
            f"{r['screenId']} ({r['screenName']})",
            r["module"],
            f"{r['totalScore']:.1f} / 10",
            len(r["defects"]),
            r["defects"][0]["detail"][:110] if r["defects"] else "See DOM/layout notes",
        ]
        for idx, r in enumerate(stats["lowest5"], start=1)
    ]
    add_styled_table(
        doc,
        ["Rank", "Screen", "Module", "Score", "Defects", "Primary Issue"],
        low_rows,
        font_size=8.0,
    )

    doc.add_heading("Global Cross-Screen QA Consistency Check", level=2)
    g_rows = [[g["area"], g["scope"], g["detail"], g["fix"]] for g in global_checks]
    add_styled_table(
        doc,
        ["Area", "Scope", "Observed Pattern", "Recommended Fix"],
        g_rows,
        font_size=8.0,
    )

    doc.add_heading("Master 82-Screen QA & UI/UX Scorecard", level=2)
    sc_rows = []
    for r in sorted(records, key=lambda x: x["index"]):
        sc = r["scores"]
        sc_rows.append([
            r["screenId"],
            r["screenName"],
            r["module"],
            f"{sc['alignment']:.1f}",
            f"{sc['spacing']:.1f}",
            f"{sc['copy']:.1f}",
            f"{sc['visual']:.1f}",
            f"{sc['accessibility']:.1f}",
            f"{r['totalScore']:.1f}",
            len(r["defects"]),
        ])
    add_styled_table(
        doc,
        ["ID", "Screen Name", "Module", "Align", "Space", "Copy", "Visual", "A11y", "Total /10", "Defects"],
        sc_rows,
        font_size=7.5,
    )

    doc.add_page_break()
    doc.add_heading("Section 6 — Screen-by-Screen QA & UI/UX Review (Lowest Score to Highest Score)", level=1)

    for idx, r in enumerate(records, start=1):
        sc = r["scores"]
        d = r["dom"]
        doc.add_heading(
            f"{idx}. {r['screenId']} — {r['screenName']} ({r['module']}) — {r['totalScore']:.1f} / 10",
            level=2,
        )
        p_meta = doc.add_paragraph(f"URL: {r['url']}")
        p_meta.runs[0].font.size = Pt(8.5)

        thumb_path = make_thumbnail(r["viewportScreenshot"], r["screenId"])
        p_img = doc.add_paragraph()
        p_img.alignment = WD_ALIGN_PARAGRAPH.CENTER
        p_img.add_run().add_picture(thumb_path, width=Inches(5.8))

        add_styled_table(
            doc,
            ["Alignment (/2)", "Spacing (/2)", "Copy (/2)", "Visual (/2)", "Accessibility (/2)", "Overall (/10)", "DOM Signals"],
            [[
                f"{sc['alignment']:.1f}",
                f"{sc['spacing']:.1f}",
                f"{sc['copy']:.1f}",
                f"{sc['visual']:.1f}",
                f"{sc['accessibility']:.1f}",
                f"{r['totalScore']:.1f} / 10",
                f"Overflow:{d['horizontalOverflow']} | BrokenImg:{d['brokenImagesCount']} | <36px:{d['smallTargetsCount']} | MissingH1:{d['missingH1']}",
            ]],
            font_size=7.5,
        )

        if r["defects"]:
            d_rows = [
                [f"[{df['category']}]", df["severity"], df["location"], df["detail"], df["fix"]]
                for df in r["defects"]
            ]
            add_styled_table(
                doc,
                ["Category", "Severity", "Exact Location", "Observed Defect", "Specific CSS / Copy Fix"],
                d_rows,
                font_size=7.5,
            )

        if r["cleanCategories"]:
            p_clean = doc.add_paragraph(f"Clean Categories (None detected): {', '.join(r['cleanCategories'])}")
            p_clean.runs[0].font.size = Pt(8.5)

        p_ux_hdr = doc.add_paragraph("Scope for UX Improvement:")
        p_ux_hdr.runs[0].bold = True
        p_ux_hdr.runs[0].font.size = Pt(8.5)
        for imp in r["uxImprovements"]:
            p_imp = doc.add_paragraph(imp, style="List Bullet")
            if p_imp.runs:
                p_imp.runs[0].font.size = Pt(8.5)

    doc.save(DOCX_PATH)


def main():
    with open(RAW_JSON_PATH, "r", encoding="utf-8") as f:
        raw_data = json.load(f)
    with open(UI_UX_JSON_PATH, "r", encoding="utf-8") as f:
        ui_data = json.load(f)

    records = prepare_records(raw_data, ui_data)
    stats = compute_exec_stats(records)
    global_checks = build_global_checks(raw_data["pages"], records)

    append_markdown(records, stats, global_checks)
    append_docx(records, stats, global_checks)
    print(f"Appended Sections 5 & 6 for {len(records)} screens (avg {stats['avg']:.2f}/10) to:")
    print(f"  {DOCX_PATH}")
    print(f"  {MD_PATH}")


if __name__ == "__main__":
    main()

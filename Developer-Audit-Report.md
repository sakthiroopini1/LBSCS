# LBSCS Beta 2.0 — Developer Performance Audit Report

- **Generated:** 2026-12-11 13:18:26
- **Crawl Mode:** cold-cache (CDP Network.clearBrowserCache + setCacheDisabled) | **Viewport:** 1440x900

## Section 1 — Performance Executive Summary

- **Total URLs Tested:** 82
- **Unique Root-Cause Issues:** 84 (Critical: 8, High: 54, Medium: 22)
- **Total Screen-Level Violations:** 1602 (Critical: 108, High: 634, Medium: 860)

| Metric | Median (p50) | p95 | Target Threshold |
|---|---:|---:|---|
| TTFB | 357.0 ms | 525.2 ms | <= 800 ms |
| First Contentful Paint (FCP) | 974.0 ms | 1632.6 ms | <= 1800 ms |
| DOM `loadEventEnd` | 930.3 ms | 1688.2 ms | — |
| Effective Full Load (`networkidle`) | 2846.7 ms | 4348.9 ms | <= 3000 ms |
| Total Page Weight | 1575.3 KB | 1813.7 KB | <= 500 KB/asset |

### Top Systemic Bottlenecks
- **[Critical] Slow Backend / API Latency** — `lbscsv2react.accozen.co.in/public/appconfig/listAll` (82 URLs, median 764.8 ms, max 2126.4 ms (e.g. 717.1 ms))
- **[Critical] Slow Backend / API Latency** — `lbscsv2react.accozen.co.in/public/auth/userInfo` (82 URLs, median 829.9 ms, max 2155.9 ms (e.g. 904.4 ms))
- **[Critical] Failed or Erroring Requests** — `storage.googleapis.com/albumzen/` (81 URLs, Request failed (net::ERR_BLOCKED_BY_ORB))
- **[Critical] Slow Backend / API Latency** — `lbscsv2react.accozen.co.in/public/roleacess/listAll` (81 URLs, median 862.6 ms, max 1577.5 ms (e.g. 1439.7 ms))
- **[Critical] Slow Backend / API Latency** — `lbscsv2react.accozen.co.in/public/uom/listAll` (27 URLs, median 882.4 ms, max 1798.6 ms (e.g. 1144.9 ms))

## Section 2 — URL Performance Benchmark Table (Slowest to Fastest)

| Rank | Screen | Module | URL | TTFB (ms) | FCP (ms) | Full Load (ms) | Weight (KB) | Issues |
|---:|---|---|---|---:|---:|---:|---:|---:|
| 1 | screen-65 (Sales Order Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add | 441.0 | 1864.0 | 4987.4 | 1545.3 | 27 |
| 2 | screen-69 (Sales Invoice Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add | 343.8 | 1328.0 | 4673.4 | 1550.3 | 31 |
| 3 | screen-72 (Sales Invoice Duplicate) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6 | 347.0 | 856.0 | 4661.2 | 1544.0 | 28 |
| 4 | screen-01 (Inventory Stock) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1 | 357.1 | 1024.0 | 4557.4 | 1813.4 | 20 |
| 5 | screen-26 (HSN Code List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1 | 416.5 | 2144.0 | 4353.4 | 1811.1 | 21 |
| 6 | screen-70 (Sales Invoice Edit) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/edit/43 | 343.4 | 992.0 | 4263.3 | 1542.5 | 26 |
| 7 | screen-66 (Sales Order Edit) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36 | 363.6 | 692.0 | 4230.1 | 1602.9 | 28 |
| 8 | screen-27 (Tax Group Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/add | 448.0 | 1728.0 | 4154.2 | 1509.0 | 16 |
| 9 | screen-81 (Customer Sales Invoice Edit) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1 | 431.6 | 1088.0 | 4119.8 | 1531.0 | 23 |
| 10 | screen-39 (Purchase Invoice Add) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add | 345.2 | 788.0 | 4040.2 | 1578.7 | 27 |
| 11 | screen-40 (Purchase Invoice Edit) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7 | 359.2 | 960.0 | 3929.6 | 1580.0 | 27 |
| 12 | screen-49 (Good Received Note Add) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/add | 340.3 | 808.0 | 3878.6 | 1554.8 | 21 |
| 13 | screen-58 (Customer Edit) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23 | 712.6 | 1240.0 | 3809.0 | 1513.0 | 21 |
| 14 | screen-13 (Products View) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30 | 405.1 | 2084.0 | 3731.7 | 1597.7 | 23 |
| 15 | screen-74 (Sales Payment Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add | 362.9 | 1636.0 | 3686.7 | 1571.9 | 21 |
| 16 | screen-12 (Products Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54 | 541.1 | 984.0 | 3685.1 | 1518.4 | 27 |
| 17 | screen-05 (Stock Wastage Add) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventory/stockwastage/1/add | 364.3 | 976.0 | 3670.6 | 1515.2 | 18 |
| 18 | screen-29 (Tax Group List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/taxgroup/list/page/1 | 401.9 | 1008.0 | 3525.5 | 1810.4 | 20 |
| 19 | screen-80 (Customer Sales Invoice Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/add | 338.8 | 940.0 | 3487.3 | 1528.6 | 21 |
| 20 | screen-50 (Good Received Note Edit) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3 | 345.2 | 864.0 | 3439.2 | 1556.6 | 24 |
| 21 | screen-11 (Products Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add | 345.9 | 1044.0 | 3432.2 | 1516.8 | 24 |
| 22 | screen-36 (Delivery Challan Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/add | 344.9 | 876.0 | 3427.4 | 1516.7 | 19 |
| 23 | screen-61 (Sales Estimate Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/sales/salesestimate/1/add | 341.7 | 884.0 | 3421.8 | 1530.9 | 24 |
| 24 | screen-62 (Sales Estimate Edit) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18 | 336.1 | 944.0 | 3388.5 | 1594.8 | 28 |
| 25 | screen-67 (Sales Order View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/36 | 339.6 | 1532.0 | 3312.1 | 1630.0 | 18 |
| 26 | screen-43 (Purchase Payment Add) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add | 356.9 | 872.0 | 3297.4 | 1552.4 | 20 |
| 27 | screen-54 (Purchase Order Add) | PurchaseOrder | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add | 345.3 | 708.0 | 3259.2 | 1565.5 | 23 |
| 28 | screen-08 (Inventory Transit View) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/1/view/19 | 568.3 | 1568.0 | 3225.8 | 1509.8 | 17 |
| 29 | screen-14 (Products List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product/list/page/1 | 355.7 | 1276.0 | 3138.7 | 1813.7 | 20 |
| 30 | screen-17 (Services List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/service/list/page/1 | 419.6 | 1476.0 | 3074.6 | 1811.3 | 21 |
| 31 | screen-75 (Sales Payment View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/view/15 | 459.5 | 1212.0 | 3067.7 | 1595.0 | 18 |
| 32 | screen-16 (Services Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/edit/55 | 429.5 | 1028.0 | 3060.8 | 1508.5 | 19 |
| 33 | screen-52 (Good Received Note View) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3 | 340.9 | 804.0 | 3051.6 | 1538.2 | 19 |
| 34 | screen-63 (Sales Estimate View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/18 | 337.8 | 744.0 | 3000.6 | 1629.3 | 18 |
| 35 | screen-22 (Bundle Configuration Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/edit/7 | 547.2 | 992.0 | 2982.5 | 1512.5 | 18 |
| 36 | screen-28 (Tax Group Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/edit/4 | 348.4 | 1172.0 | 2940.9 | 1509.6 | 16 |
| 37 | screen-73 (Sales Payment List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1 | 353.3 | 1152.0 | 2924.0 | 1813.5 | 19 |
| 38 | screen-79 (Customer Sales Invoice Return List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/list/page/1 | 354.7 | 1256.0 | 2921.4 | 1810.5 | 19 |
| 39 | screen-48 (Purchase Payment Return View) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/1/view/124 | 423.2 | 860.0 | 2856.2 | 1595.1 | 17 |
| 40 | screen-71 (Sales Invoice View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/1/view/6 | 337.0 | 916.0 | 2851.2 | 1630.5 | 18 |
| 41 | screen-23 (Bundle Configuration List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/bundleconfig/list/page/1 | 392.5 | 1076.0 | 2847.8 | 1811.2 | 19 |
| 42 | screen-24 (HSN Code Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/add | 427.1 | 1060.0 | 2845.6 | 1507.4 | 13 |
| 43 | screen-37 (Delivery Challan Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7 | 346.5 | 984.0 | 2816.6 | 1513.7 | 19 |
| 44 | screen-76 (Sales Payment Return List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/list/page/1 | 384.7 | 948.0 | 2812.0 | 1811.1 | 19 |
| 45 | screen-78 (Sales Payment Return View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/view/57 | 348.9 | 1072.0 | 2788.9 | 1595.5 | 17 |
| 46 | screen-32 (Tax List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/tax/list/page/1 | 416.5 | 1096.0 | 2729.4 | 1810.5 | 19 |
| 47 | screen-44 (Purchase Payment List) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/list/page/1 | 394.3 | 960.0 | 2725.3 | 1812.2 | 19 |
| 48 | screen-15 (Services Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/add | 384.1 | 1076.0 | 2714.6 | 1505.8 | 15 |
| 49 | screen-04 (Stock Wastage List) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/stockwastage/list/page/1 | 463.5 | 972.0 | 2713.2 | 1812.3 | 19 |
| 50 | screen-64 (Sales Order List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesorder/list/page/1 | 347.7 | 992.0 | 2704.0 | 1813.1 | 19 |
| 51 | screen-77 (Sales Payment Return Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/add | 357.5 | 908.0 | 2697.3 | 1563.2 | 18 |
| 52 | screen-03 (Stock Adjustment Add) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventory/stockadjustment/1/add | 442.1 | 860.0 | 2671.6 | 1510.6 | 16 |
| 53 | screen-02 (Stock Adjustment List) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/stockadjustment/list/page/1 | 364.5 | 984.0 | 2663.9 | 1812.2 | 19 |
| 54 | screen-68 (Sales Invoice List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1 | 340.1 | 1044.0 | 2653.2 | 1815.0 | 20 |
| 55 | screen-41 (Purchase Invoice List) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1 | 433.5 | 996.0 | 2643.7 | 1812.3 | 20 |
| 56 | screen-09 (Exceed Min Stock Product) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/minstock/list/page/1 | 342.7 | 1004.0 | 2623.9 | 1813.8 | 20 |
| 57 | screen-06 (Inventory Transit List) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/list/page/1 | 404.2 | 984.0 | 2615.9 | 1811.4 | 19 |
| 58 | screen-47 (Purchase Payment Return List) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1 | 352.6 | 800.0 | 2607.2 | 1811.2 | 19 |
| 59 | screen-25 (HSN Code Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/edit/4 | 369.8 | 936.0 | 2602.2 | 1508.2 | 14 |
| 60 | screen-33 (Category Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/add | 528.4 | 1120.0 | 2592.1 | 1504.8 | 13 |
| 61 | screen-55 (Purchase Order View) | PurchaseOrder | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4 | 384.5 | 972.0 | 2579.3 | 1562.4 | 15 |
| 62 | screen-35 (Category List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/category/list/page/1 | 351.0 | 1032.0 | 2568.1 | 1810.9 | 19 |
| 63 | screen-30 (Tax Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/add | 397.4 | 952.0 | 2563.1 | 1507.4 | 13 |
| 64 | screen-10 (Stock Trace) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/stocktrace/list/page/1 | 341.2 | 1064.0 | 2558.7 | 1812.7 | 19 |
| 65 | screen-82 (Customer Sales Invoice View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/1/view/1 | 335.6 | 844.0 | 2551.1 | 1620.8 | 17 |
| 66 | screen-18 (UOM List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/uom/list/page/1 | 353.6 | 976.0 | 2513.0 | 1811.2 | 19 |
| 67 | screen-56 (Customer List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1 | 365.4 | 788.0 | 2512.9 | 1817.8 | 20 |
| 68 | screen-46 (Purchase Payment Return Add) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add | 361.6 | 804.0 | 2507.4 | 1538.3 | 16 |
| 69 | screen-51 (Good Received Note List) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1 | 345.1 | 848.0 | 2501.4 | 1810.5 | 19 |
| 70 | screen-19 (UOM Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/add | 347.7 | 868.0 | 2484.0 | 1504.7 | 13 |
| 71 | screen-21 (Bundle Configuration Add) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/add | 356.1 | 836.0 | 2478.8 | 1512.2 | 17 |
| 72 | screen-07 (Inventory Transit Add) | Inventory | https://lbscsv2react.accozen.co.in/v2/#/inventory/inventorytransit/1/add | 365.5 | 836.0 | 2476.9 | 1515.5 | 17 |
| 73 | screen-20 (UOM Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/edit/20 | 351.4 | 788.0 | 2473.0 | 1505.1 | 14 |
| 74 | screen-45 (Purchase Payment View) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133 | 336.0 | 868.0 | 2471.8 | 1594.9 | 17 |
| 75 | screen-42 (Purchase Invoice View) | Purchase | https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7 | 333.4 | 768.0 | 2455.9 | 1623.4 | 19 |
| 76 | screen-53 (Purchase Order List) | PurchaseOrder | https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1 | 420.7 | 780.0 | 2434.6 | 1813.0 | 19 |
| 77 | screen-31 (Tax Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/edit/7 | 364.4 | 860.0 | 2423.6 | 1508.3 | 14 |
| 78 | screen-34 (Category Edit) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/edit/16 | 355.9 | 852.0 | 2387.5 | 1505.5 | 14 |
| 79 | screen-38 (Delivery Challan List) | Product Services | https://lbscsv2react.accozen.co.in/v2/#/deliverychallan/list/page/1 | 342.2 | 760.0 | 2350.7 | 1811.0 | 19 |
| 80 | screen-57 (Customer Add) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customer/1/add | 340.0 | 724.0 | 2325.1 | 1510.7 | 16 |
| 81 | screen-60 (Sales Estimate List) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1 | 341.9 | 692.0 | 2280.1 | 1813.9 | 19 |
| 82 | screen-59 (Customer View) | SalesModule | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | 448.4 | 992.0 | 2023.1 | 1490.0 | 26 |

## Section 3 — Prioritized Performance Issue Log

| ID | Severity | Category | Affected URL(s) | Offending Asset / Endpoint | Measured vs. Target | Recommended Engineering Fix |
|---|---|---|---|---|---|---|
| PERF-001 | Critical | Slow Backend / API Latency | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add) | `lbscsv2react.accozen.co.in/public/appconfig/listAll` | median 764.8 ms, max 2126.4 ms (e.g. 717.1 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-002 | Critical | Slow Backend / API Latency | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/auth/userInfo` | median 829.9 ms, max 2155.9 ms (e.g. 904.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-003 | Critical | Failed or Erroring Requests | 81 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `storage.googleapis.com/albumzen/` | Request failed (net::ERR_BLOCKED_BY_ORB) (target: HTTP 200) | Fix failing API endpoint or missing static asset (HTTP 4xx/5xx); verify backend route, auth token handling, and error boundaries. |
| PERF-004 | Critical | Slow Backend / API Latency | 81 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/roleacess/listAll` | median 862.6 ms, max 1577.5 ms (e.g. 1439.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-005 | Critical | Slow Backend / API Latency | 27 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add) | `lbscsv2react.accozen.co.in/public/uom/listAll` | median 882.4 ms, max 1798.6 ms (e.g. 1144.9 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-006 | Critical | Slow Backend / API Latency | 25 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add) | `lbscsv2react.accozen.co.in/public/product/listAll` | median 1091.8 ms, max 1775.4 ms (e.g. 1539 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-007 | Critical | Slow Backend / API Latency | 16 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/customer/search` | median 1860.1 ms, max 2416.4 ms (e.g. 2233.6 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-008 | Critical | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1 | `lbscsv2react.accozen.co.in/public/stock/listAll` | median 1808.4 ms, max 1808.4 ms (e.g. 1808.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-009 | High | Heavy or Unoptimized Assets | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/v2/assets/index-DoVz6HNB.js` | median 1002.3 KB, max 1002.3 KB (e.g. 1002.3 KB transferSize) (target: <= 500 KB) | Split oversized JS/CSS/image bundles (< 500 KB per asset) via route-based code splitting, tree-shaking, and WebP/AVIF image compression. |
| PERF-010 | High | Slow Page Rendering | 34 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `Effective Full Load (networkidle)` | median 3598.1 ms, max 4987.4 ms (e.g. 4987.4 ms (onload: 1830.3 ms)) (target: <= 3000 ms) | Reduce initial JS execution and waterfall API calls on route mount; parallelize independent API fetches and lazy-load secondary widgets to reach <= 3.0 s. |
| PERF-011 | High | Slow Backend / API Latency | 18 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/attribute/listAll` | median 873.2 ms, max 1081.8 ms (e.g. 1030.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-012 | High | Slow Backend / API Latency | 18 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/branchMaster/listAll` | median 903.6 ms, max 1197.2 ms (e.g. 1140.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-013 | High | Slow Backend / API Latency | 18 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/tax/listAll` | median 906.6 ms, max 1478.3 ms (e.g. 1107.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-014 | High | Slow Backend / API Latency | 10 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/view/15, https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/1/view/124) | `lbscsv2react.accozen.co.in/public/advancepayment/listAll` | median 745.0 ms, max 1011.6 ms (e.g. 658.9 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-015 | High | Slow Backend / API Latency | 7 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add) | `lbscsv2react.accozen.co.in/public/employee/listAll` | median 1052.9 ms, max 1152.6 ms (e.g. 1067.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-016 | High | Slow Backend / API Latency | 6 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/public/dueTerms/listAll` | median 1001.8 ms, max 1084.1 ms (e.g. 1038.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-017 | High | Slow Backend / API Latency | 5 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add, https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54, https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add) | `lbscsv2react.accozen.co.in/public/category/listAll` | median 957.4 ms, max 1217.5 ms (e.g. 1108.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-018 | High | Slow Backend / API Latency | 4 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54, https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add) | `lbscsv2react.accozen.co.in/public/hsnCode/listAll` | median 766.9 ms, max 1045.8 ms (e.g. 726 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-019 | High | Slow Backend / API Latency | 4 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6, https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add) | `lbscsv2react.accozen.co.in/public/general/nextInvoiceNo` | median 1035.2 ms, max 1064.5 ms (e.g. 1064.5 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-020 | High | Slow Backend / API Latency | 4 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30, https://lbscsv2react.accozen.co.in/v2/#/stockwastage/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/stockadjustment/list/page/1) | `lbscsv2react.accozen.co.in/public/stock/InventoryAdjustment_list` | median 815.9 ms, max 863.8 ms (e.g. 784 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-021 | High | Slow Backend / API Latency | 4 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add, https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add, https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/add) | `lbscsv2react.accozen.co.in/public/paymentTerm/listAll` | median 760.6 ms, max 920.9 ms (e.g. 920.9 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-022 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/edit/43 | `lbscsv2react.accozen.co.in/public/tag/listAll` | median 947.6 ms, max 1295.3 ms (e.g. 1014.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-023 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/edit/43 | `lbscsv2react.accozen.co.in/public/agent/listAll` | median 989.8 ms, max 1134.2 ms (e.g. 1134.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-024 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/edit/43, https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/1/view/6 | `lbscsv2react.accozen.co.in/public/invoice/detail` | median 1056.8 ms, max 1077.5 ms (e.g. 1056.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-025 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23, https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23, https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7 | `lbscsv2react.accozen.co.in/public/customer/detail` | median 802.4 ms, max 1195.8 ms (e.g. 1195.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-026 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3, https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3 | `lbscsv2react.accozen.co.in/public/grn/listAll` | median 685.9 ms, max 842.7 ms (e.g. 842.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-027 | High | Slow Page Rendering | https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add | `First Contentful Paint (FCP)` | median 2084.0 ms, max 2144.0 ms (e.g. 1864 ms) (target: <= 1800 ms) | Reduce initial JS execution and waterfall API calls on route mount; parallelize independent API fetches and lazy-load secondary widgets to reach <= 3.0 s. |
| PERF-028 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add, https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54 | `lbscsv2react.accozen.co.in/public/acodeType/getAcodeType` | median 812.5 ms, max 1051.2 ms (e.g. 1051.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-029 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36, https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/36 | `lbscsv2react.accozen.co.in/public/salesorder/detail` | median 1008.9 ms, max 1194.2 ms (e.g. 1194.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-030 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7 | `lbscsv2react.accozen.co.in/public/tcs/listAll` | median 1006.4 ms, max 1078.5 ms (e.g. 1078.5 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-031 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/customer/1/add, https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23 | `lbscsv2react.accozen.co.in/public/gstTreatment/listAll` | median 780.0 ms, max 1082.3 ms (e.g. 1082.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-032 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18, https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/18 | `lbscsv2react.accozen.co.in/public/quote/detail` | median 827.3 ms, max 920.0 ms (e.g. 827.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-033 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/1/view/1, https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1 | `lbscsv2react.accozen.co.in/public/customer_invoicereturn/detail` | median 681.1 ms, max 688.2 ms (e.g. 688.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-034 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7, https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7 | `lbscsv2react.accozen.co.in/public/purchaseinvoice/detail` | median 867.0 ms, max 982.9 ms (e.g. 982.9 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-035 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54, https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30 | `lbscsv2react.accozen.co.in/public/productTierPricing/listAll` | median 853.5 ms, max 959.7 ms (e.g. 747.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-036 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3, https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3 | `lbscsv2react.accozen.co.in/public/image/getImage` | median 582.7 ms, max 627.1 ms (e.g. 538.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-037 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/salesestimate/1/add, https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18 | `lbscsv2react.accozen.co.in/public/contact/search` | median 971.8 ms, max 980.2 ms (e.g. 980.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-038 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/bundleconfig/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/edit/7 | `lbscsv2react.accozen.co.in/public/productBundleMapping/listAll` | median 750.8 ms, max 755.3 ms (e.g. 755.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-039 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7 | `lbscsv2react.accozen.co.in/public/deliveryNote/detail` | median 772.0 ms, max 887.2 ms (e.g. 656.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-040 | High | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `lbscsv2react.accozen.co.in/v2/assets/index-DoVz6HNB.js` | median 1002.0 KB, max 1002.0 KB (e.g. Uncompressed (1002.0 KB, Content-Encoding: none)) (target: gzip or br compression) | Enable Brotli (`br`) and gzip compression at Nginx/CDN for all JS, CSS, JSON, and SVG responses. |
| PERF-041 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1 | `lbscsv2react.accozen.co.in/public/attachment/listAll` | median 976.6 ms, max 976.6 ms (e.g. 976.6 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-042 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1 | `lbscsv2react.accozen.co.in/public/invoice/listAllItemByCustomer` | median 1186.4 ms, max 1186.4 ms (e.g. 1186.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-043 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30 | `lbscsv2react.accozen.co.in/public/reports/ItemWisePurchaseDetailsList` | median 862.0 ms, max 862.0 ms (e.g. 862 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-044 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30 | `lbscsv2react.accozen.co.in/public/reports/ItemWiseDetailsList` | median 749.3 ms, max 749.3 ms (e.g. 749.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-045 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54 | `lbscsv2react.accozen.co.in/public/level/listAll` | median 600.0 ms, max 600.0 ms (e.g. 600 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-046 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add | `lbscsv2react.accozen.co.in/public/transationcategory/listAll` | median 805.4 ms, max 805.4 ms (e.g. 805.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-047 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/1/view/19 | `lbscsv2react.accozen.co.in/public/inventoryTrasit/detail/{id}` | median 843.0 ms, max 843.0 ms (e.g. 843 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-048 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/edit/4 | `lbscsv2react.accozen.co.in/public/tax/groupdetail` | median 1032.7 ms, max 1032.7 ms (e.g. 1032.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-049 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/list/page/1 | `lbscsv2react.accozen.co.in/public/customer_invoicereturn/listAll` | median 703.4 ms, max 703.4 ms (e.g. 703.4 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-050 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/1/view/6 | `lbscsv2react.accozen.co.in/public/payment/listAll` | median 693.6 ms, max 693.6 ms (e.g. 693.6 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-051 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesorder/list/page/1 | `lbscsv2react.accozen.co.in/public/salesorder/listAll` | median 1422.8 ms, max 1422.8 ms (e.g. 1422.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-052 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1 | `lbscsv2react.accozen.co.in/public/invoice/summary` | median 763.8 ms, max 763.8 ms (e.g. 763.8 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-053 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1 | `lbscsv2react.accozen.co.in/public/invoice/listAll` | median 903.0 ms, max 903.0 ms (e.g. 903 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-054 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1 | `lbscsv2react.accozen.co.in/public/purchaseinvoice/listAll` | median 663.0 ms, max 663.0 ms (e.g. 663 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-055 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/minstock/list/page/1 | `lbscsv2react.accozen.co.in/public/stock/MinStocklist` | median 669.5 ms, max 669.5 ms (e.g. 669.5 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-056 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/list/page/1 | `lbscsv2react.accozen.co.in/public/inventoryTrasit/listAll` | median 726.6 ms, max 726.6 ms (e.g. 726.6 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-057 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4 | `lbscsv2react.accozen.co.in/public/purchasequote/detail` | median 760.2 ms, max 760.2 ms (e.g. 760.2 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-058 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1 | `lbscsv2react.accozen.co.in/public/customer/listAll` | median 1445.7 ms, max 1445.7 ms (e.g. 1445.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-059 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7 | `lbscsv2react.accozen.co.in/public/purchasepayment/listAll` | median 738.3 ms, max 738.3 ms (e.g. 738.3 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-060 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1 | `lbscsv2react.accozen.co.in/public/purchasequote/listAll` | median 817.7 ms, max 817.7 ms (e.g. 817.7 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-061 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/deliverychallan/list/page/1 | `lbscsv2react.accozen.co.in/public/deliveryNote/listAll` | median 660.9 ms, max 660.9 ms (e.g. 660.9 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-062 | High | Slow Backend / API Latency | https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1 | `lbscsv2react.accozen.co.in/public/quote/listAll` | median 1340.0 ms, max 1340.0 ms (e.g. 1340 ms) (target: <= 500 ms) | Optimize slow API query (add DB indexes, eager-load relations, paginate large payloads, or cache lookup endpoints < 500 ms). |
| PERF-063 | Medium | Render-Blocking Resources | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add) | `fonts.googleapis.com/css2` | median 129.6 ms, max 578.6 ms (e.g. renderBlockingStatus=blocking (266.4 ms)) (target: Non-blocking (defer/async/inline critical)) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-064 | Medium | Heavy or Unoptimized Assets | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `storage.googleapis.com/albumzen/` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-065 | Medium | Render-Blocking Resources | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `cdn.jsdelivr.net/npm/resize-observer-polyfill@1.5.1/dist/ResizeObserver.min.js` | median 95.6 ms, max 611.6 ms (e.g. renderBlockingStatus=blocking (56.3 ms)) (target: Non-blocking (defer/async/inline critical)) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-066 | Medium | Render-Blocking Resources | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `maps.googleapis.com/maps/api/js` | median 361.4 ms, max 1147.0 ms (e.g. renderBlockingStatus=blocking (258.1 ms)) (target: Non-blocking (defer/async/inline critical)) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-067 | Medium | Render-Blocking Resources | 82 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6) | `lbscsv2react.accozen.co.in/v2/assets/index-CKnL5U8W.css` | median 93.6 ms, max 419.5 ms (e.g. renderBlockingStatus=blocking (66.4 ms)) (target: Non-blocking (defer/async/inline critical)) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-068 | Medium | Render-Blocking Resources | 41 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36) | `lbscsv2react.accozen.co.in/v2/assets/bank-entry-Ds_uHoG0.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-069 | Medium | Render-Blocking Resources | 32 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36) | `lbscsv2react.accozen.co.in/v2/assets/SalesPaymentOrderTable-C22CNAaw.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-070 | Medium | Render-Blocking Resources | 31 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1) | `lbscsv2react.accozen.co.in/v2/assets/trial-balance-report-B9YBTuHO.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-071 | Medium | Render-Blocking Resources | 31 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36) | `lbscsv2react.accozen.co.in/v2/assets/master-add-B0aoOepD.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-072 | Medium | Render-Blocking Resources | 27 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1, https://lbscsv2react.accozen.co.in/v2/#/taxgroup/list/page/1) | `lbscsv2react.accozen.co.in/v2/assets/master-list-DxXE_kG3.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-073 | Medium | Render-Blocking Resources | 19 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add, https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7, https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/add) | `lbscsv2react.accozen.co.in/v2/assets/PurchaseModule-Df8a9S6W.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-074 | Medium | Render-Blocking Resources | 10 URLs (slowest: https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30, https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/36, https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/view/15) | `lbscsv2react.accozen.co.in/v2/assets/master-view-BE8Dk94b.css` | Render-blocking stylesheet in <head> (target: Critical CSS / preload) | Add `defer` or `type="module"` to head scripts and inline critical CSS / preload non-blocking stylesheets so initial paint is not delayed. |
| PERF-075 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `fonts.googleapis.com/css2` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-076 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `cdn.jsdelivr.net/npm/resize-observer-polyfill@1.5.1/dist/ResizeObserver.min.js` | median 2.4 KB, max 2.4 KB (e.g. Uncompressed (2.4 KB, Content-Encoding: none)) (target: gzip or br compression) | Enable Brotli (`br`) and gzip compression at Nginx/CDN for all JS, CSS, JSON, and SVG responses. |
| PERF-077 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `cdn.jsdelivr.net/npm/resize-observer-polyfill@1.5.1/dist/ResizeObserver.min.js` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-078 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `maps.googleapis.com/maps/api/js` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-079 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `lbscsv2react.accozen.co.in/v2/assets/index-DoVz6HNB.js` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-080 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `lbscsv2react.accozen.co.in/v2/assets/index-CKnL5U8W.css` | median 74.2 KB, max 74.2 KB (e.g. Uncompressed (74.2 KB, Content-Encoding: none)) (target: gzip or br compression) | Enable Brotli (`br`) and gzip compression at Nginx/CDN for all JS, CSS, JSON, and SVG responses. |
| PERF-081 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `lbscsv2react.accozen.co.in/v2/assets/index-CKnL5U8W.css` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-082 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `static.cloudflareinsights.com/beacon.min.js/vce701823e78c4301a35b7e07294d87301792088814092` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-083 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `lbscsv2react.accozen.co.in/v2/assets/favicon-Bksy1JPm.svg` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |
| PERF-084 | Medium | Heavy or Unoptimized Assets | https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23 | `storage.googleapis.com/albumzen/lbscs_v2/logo/2026-11-04/QjMprO86/a0d80c041dffe9d64355d3125995abbe1fa85547.png` | Cache-Control: missing (target: Immutable / max-age >= 86400) | Set `Cache-Control: public, max-age=31536000, immutable` on content-hashed JS/CSS/font/image assets. |

## Section 4 — Trace, Raw Data & DOM Signal Appendix

- **Raw CSV:** `audit/audit-raw-data.csv`
- **Raw JSON:** `audit/audit-raw-data.json`
- **Screenshots Directory:** `audit/screenshots/` (`164` viewport + full-page PNGs)
- **Playwright Traces (5 Slowest URLs):**
  - `audit/traces/rank-01-screen-65-sales-order-add.zip` — screen-65 (Sales Order Add, 4987.4 ms)
  - `audit/traces/rank-02-screen-69-sales-invoice-add.zip` — screen-69 (Sales Invoice Add, 4673.4 ms)
  - `audit/traces/rank-03-screen-72-sales-invoice-duplicate.zip` — screen-72 (Sales Invoice Duplicate, 4661.2 ms)
  - `audit/traces/rank-04-screen-01-inventory-stock.zip` — screen-01 (Inventory Stock, 4557.4 ms)
  - `audit/traces/rank-05-screen-26-hsn-code-list.zip` — screen-26 (HSN Code List, 4353.4 ms)

### Objective DOM Signals Reference (For UI/UX Pass)

| Screen | Overflow | Broken Imgs | Missing Alt | Targets <36px | Missing Title | Missing H1 | Viewport Shot |
|---|---|---:|---:|---:|---|---|---|
| screen-65 (Sales Order Add) | False | 0 | 0 | 14 | False | True | `audit/screenshots/screen-65-viewport.png` |
| screen-69 (Sales Invoice Add) | False | 0 | 0 | 13 | False | True | `audit/screenshots/screen-69-viewport.png` |
| screen-72 (Sales Invoice Duplicate) | False | 0 | 0 | 18 | False | True | `audit/screenshots/screen-72-viewport.png` |
| screen-01 (Inventory Stock) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-01-viewport.png` |
| screen-26 (HSN Code List) | False | 0 | 0 | 14 | False | True | `audit/screenshots/screen-26-viewport.png` |
| screen-70 (Sales Invoice Edit) | False | 0 | 0 | 13 | False | True | `audit/screenshots/screen-70-viewport.png` |
| screen-66 (Sales Order Edit) | False | 0 | 0 | 35 | False | True | `audit/screenshots/screen-66-viewport.png` |
| screen-27 (Tax Group Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-27-viewport.png` |
| screen-81 (Customer Sales Invoice Edit) | False | 0 | 0 | 16 | False | True | `audit/screenshots/screen-81-viewport.png` |
| screen-39 (Purchase Invoice Add) | False | 0 | 0 | 13 | False | True | `audit/screenshots/screen-39-viewport.png` |
| screen-40 (Purchase Invoice Edit) | False | 0 | 0 | 21 | False | True | `audit/screenshots/screen-40-viewport.png` |
| screen-49 (Good Received Note Add) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-49-viewport.png` |
| screen-58 (Customer Edit) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-58-viewport.png` |
| screen-13 (Products View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-13-viewport.png` |
| screen-74 (Sales Payment Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-74-viewport.png` |
| screen-12 (Products Edit) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-12-viewport.png` |
| screen-05 (Stock Wastage Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-05-viewport.png` |
| screen-29 (Tax Group List) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-29-viewport.png` |
| screen-80 (Customer Sales Invoice Add) | False | 0 | 0 | 12 | False | True | `audit/screenshots/screen-80-viewport.png` |
| screen-50 (Good Received Note Edit) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-50-viewport.png` |
| screen-11 (Products Add) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-11-viewport.png` |
| screen-36 (Delivery Challan Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-36-viewport.png` |
| screen-61 (Sales Estimate Add) | False | 0 | 0 | 13 | False | True | `audit/screenshots/screen-61-viewport.png` |
| screen-62 (Sales Estimate Edit) | False | 0 | 0 | 25 | False | True | `audit/screenshots/screen-62-viewport.png` |
| screen-67 (Sales Order View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-67-viewport.png` |
| screen-43 (Purchase Payment Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-43-viewport.png` |
| screen-54 (Purchase Order Add) | False | 0 | 0 | 11 | False | True | `audit/screenshots/screen-54-viewport.png` |
| screen-08 (Inventory Transit View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-08-viewport.png` |
| screen-14 (Products List) | False | 0 | 0 | 59 | False | True | `audit/screenshots/screen-14-viewport.png` |
| screen-17 (Services List) | False | 0 | 0 | 12 | False | True | `audit/screenshots/screen-17-viewport.png` |
| screen-75 (Sales Payment View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-75-viewport.png` |
| screen-16 (Services Edit) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-16-viewport.png` |
| screen-52 (Good Received Note View) | False | 0 | 0 | 4 | False | True | `audit/screenshots/screen-52-viewport.png` |
| screen-63 (Sales Estimate View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-63-viewport.png` |
| screen-22 (Bundle Configuration Edit) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-22-viewport.png` |
| screen-28 (Tax Group Edit) | False | 0 | 0 | 10 | False | True | `audit/screenshots/screen-28-viewport.png` |
| screen-73 (Sales Payment List) | False | 0 | 0 | 58 | False | True | `audit/screenshots/screen-73-viewport.png` |
| screen-79 (Customer Sales Invoice Return List) | False | 0 | 0 | 9 | False | True | `audit/screenshots/screen-79-viewport.png` |
| screen-48 (Purchase Payment Return View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-48-viewport.png` |
| screen-71 (Sales Invoice View) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-71-viewport.png` |
| screen-23 (Bundle Configuration List) | False | 0 | 0 | 14 | False | True | `audit/screenshots/screen-23-viewport.png` |
| screen-24 (HSN Code Add) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-24-viewport.png` |
| screen-37 (Delivery Challan Edit) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-37-viewport.png` |
| screen-76 (Sales Payment Return List) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-76-viewport.png` |
| screen-78 (Sales Payment Return View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-78-viewport.png` |
| screen-32 (Tax List) | False | 0 | 0 | 13 | False | True | `audit/screenshots/screen-32-viewport.png` |
| screen-44 (Purchase Payment List) | False | 0 | 0 | 58 | False | True | `audit/screenshots/screen-44-viewport.png` |
| screen-15 (Services Add) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-15-viewport.png` |
| screen-04 (Stock Wastage List) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-04-viewport.png` |
| screen-64 (Sales Order List) | False | 0 | 0 | 60 | False | True | `audit/screenshots/screen-64-viewport.png` |
| screen-77 (Sales Payment Return Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-77-viewport.png` |
| screen-03 (Stock Adjustment Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-03-viewport.png` |
| screen-02 (Stock Adjustment List) | False | 0 | 0 | 8 | False | True | `audit/screenshots/screen-02-viewport.png` |
| screen-68 (Sales Invoice List) | False | 0 | 0 | 58 | False | True | `audit/screenshots/screen-68-viewport.png` |
| screen-41 (Purchase Invoice List) | False | 0 | 0 | 14 | False | True | `audit/screenshots/screen-41-viewport.png` |
| screen-09 (Exceed Min Stock Product) | False | 0 | 0 | 4 | False | True | `audit/screenshots/screen-09-viewport.png` |
| screen-06 (Inventory Transit List) | False | 0 | 0 | 48 | False | True | `audit/screenshots/screen-06-viewport.png` |
| screen-47 (Purchase Payment Return List) | False | 0 | 0 | 12 | False | True | `audit/screenshots/screen-47-viewport.png` |
| screen-25 (HSN Code Edit) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-25-viewport.png` |
| screen-33 (Category Add) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-33-viewport.png` |
| screen-55 (Purchase Order View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-55-viewport.png` |
| screen-35 (Category List) | False | 0 | 0 | 28 | False | True | `audit/screenshots/screen-35-viewport.png` |
| screen-30 (Tax Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-30-viewport.png` |
| screen-10 (Stock Trace) | False | 0 | 0 | 12 | False | True | `audit/screenshots/screen-10-viewport.png` |
| screen-82 (Customer Sales Invoice View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-82-viewport.png` |
| screen-18 (UOM List) | False | 0 | 0 | 29 | False | True | `audit/screenshots/screen-18-viewport.png` |
| screen-56 (Customer List) | False | 0 | 0 | 59 | False | True | `audit/screenshots/screen-56-viewport.png` |
| screen-46 (Purchase Payment Return Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-46-viewport.png` |
| screen-51 (Good Received Note List) | False | 0 | 0 | 10 | False | True | `audit/screenshots/screen-51-viewport.png` |
| screen-19 (UOM Add) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-19-viewport.png` |
| screen-21 (Bundle Configuration Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-21-viewport.png` |
| screen-07 (Inventory Transit Add) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-07-viewport.png` |
| screen-20 (UOM Edit) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-20-viewport.png` |
| screen-45 (Purchase Payment View) | False | 0 | 0 | 3 | False | True | `audit/screenshots/screen-45-viewport.png` |
| screen-42 (Purchase Invoice View) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-42-viewport.png` |
| screen-53 (Purchase Order List) | False | 0 | 0 | 58 | False | True | `audit/screenshots/screen-53-viewport.png` |
| screen-31 (Tax Edit) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-31-viewport.png` |
| screen-34 (Category Edit) | False | 0 | 0 | 5 | False | True | `audit/screenshots/screen-34-viewport.png` |
| screen-38 (Delivery Challan List) | False | 0 | 0 | 14 | False | True | `audit/screenshots/screen-38-viewport.png` |
| screen-57 (Customer Add) | False | 0 | 0 | 6 | False | True | `audit/screenshots/screen-57-viewport.png` |
| screen-60 (Sales Estimate List) | False | 0 | 0 | 58 | False | True | `audit/screenshots/screen-60-viewport.png` |
| screen-59 (Customer View) | False | 0 | 0 | 7 | False | True | `audit/screenshots/screen-59-viewport.png` |

---

## Section 5 — UI/UX & QA Executive Summary

- **Total Screens Audited:** 82 (`screen-01` to `screen-82`, viewport + full-page PNGs + DOM metrics)
- **Average UI/UX Score:** **8.36 / 10** (Median: 8.5 / 10 | Min: 6.0 | Max: 10.0)
- **Total Screen-Specific QA Defects:** 234 (Critical: 2, High: 53, Medium: 97, Low: 82)
- **Defects by Category:** Alignment: 27, Spacing: 22, Spelling/Copy: 59, Truncation/Overflow: 21, Visual/Media: 27, Accessibility: 78

### Module Average Scores

| Module | Screens | Average UI/UX Score (/10) |
|---|---:|---:|
| Inventory | 10 | 8.60 |
| Product Services | 28 | 8.70 |
| Purchase | 14 | 8.25 |
| PurchaseOrder | 3 | 8.33 |
| SalesModule | 27 | 7.98 |

### Top 5 Lowest-Rated Screens

| Rank | Screen | Module | Score (/10) | Defects | Primary Issues |
|---:|---|---|---:|---:|---|
| 1 | screen-39 (Purchase Invoice Add) | Purchase | 6.0 | 6 | DOM signals report smallTargets(<36px)=13, including 10 content-area targets under 36px: ' |
| 2 | screen-69 (Sales Invoice Add) | SalesModule | 6.0 | 6 | DOM reports 13 small targets (<36px), including content-area controls: 'Add New Customer'  |
| 3 | screen-70 (Sales Invoice Edit) | SalesModule | 6.0 | 6 | DOM reports 13 small targets (<36px), including content-area controls: three 'Choose date' |
| 4 | screen-72 (Sales Invoice Duplicate) | SalesModule | 6.0 | 5 | DOM reports 18 small targets (<36px), including content-area controls: two 'Choose date' b |
| 5 | screen-68 (Sales Invoice List) | SalesModule | 6.5 | 6 | DOM signals report smallTargets(<36px)=58, including the 'Columns' toolbar button (30x30)  |

### Global Cross-Screen QA Consistency Check

| Area | Scope | Observed Pattern | Recommended Fix |
|---|---|---|---|
| Semantic Landmarks & Document Titles | 82/82 screens missing <h1>; 24/82 share static title 'LBSCS' | Every screen renders its page title as an <h4>/<h6> or typography heading rather than a semantic <h1>, and browser tab titles remain static ('Accozen' or generic app title) across routes. | Render each screen's primary page header as a single <h1> and update document.title per route via React Router/Helmet. |
| Interactive Tap/Click Target Sizing (<36x36px) | 82/82 screens contain targets < 36x36px | Shared top-bar hamburger/utility icons, table row action icon buttons, and inline '+'/'delete' icon buttons consistently measure below 36x36px (typically 24x24px to 32x32px). | Set min-width: 36px; min-height: 36px (or MUI IconButton size='medium' with 8px padding) on header, table action, and form row icon buttons. |
| Top Navbar User Avatar & ORB-Blocked Media | 81/82 screens fail loading storage.googleapis.com/albumzen/ (net::ERR_BLOCKED_BY_ORB); avatar initials switch ('U' vs 'LR') | Cross-origin company/user avatar requests fail with ERR_BLOCKED_BY_ORB in Chromium, falling back to generic initials ('U' on Inventory Stock vs 'LR' on other screens). | Serve avatar/logo images with Cross-Origin-Resource-Policy: cross-origin (or proxy via same origin) and unify avatar fallback state across modules. |
| MUI DataGrid Column Clipping on List Screens (1440px) | Shared across Inventory, Product & Services, Purchase, and Sales List screens | At 1440px laptop width, wide DataGrid tables horizontally clip trailing columns (e.g., QUANTITY, Action menu, Grand Total) inside the grid scroll container without a clear visual scroll indicator. | Enable sticky right-pinned Action columns, tighten cell padding, or set responsive flex/minWidth column definitions so primary columns and Actions stay visible at 1440px. |
| Form Label Casing, Spelling & Required Marker Consistency | Shared across Sales, Purchase, and Product/Service Add/Edit forms | Mixed label casing and phrasing appear across sibling forms ('Expiry date' vs 'Order Date *', 'Po Number' / 'Po Date' vs 'PO', 'Is Flatted Discount', 'DISC.AMOUNT' without space, 'Enter the Name' vs 'Name *'). | Standardize a shared label dictionary (Title Case, 'PO Number', 'Flat Discount', 'Disc. Amount') and consistent '* ' spacing across all form schemas. |
| List Toolbar & Action Button Styling | Shared across List vs Add/Edit/View screens | List screens mix green 'PRINT', blue '+ Add New', and unlabelled icon-only 'Columns' buttons with uneven vertical alignment next to Search popovers, while Add/Edit forms use 'BACK', 'RESET', and 'SAVE' with varying button widths. | Adopt a single MUI button-height (36px/40px), gap (8px/12px), and color-role token system across List toolbars and Form footer action bars. |

### Master 82-Screen QA & UI/UX Scorecard

| Screen ID | Screen Name | Module | Align (/2) | Space (/2) | Copy (/2) | Visual (/2) | A11y (/2) | Overall (/10) | Defects |
|---|---|---|---:|---:|---:|---:|---:|---:|---:|
| screen-01 | Inventory Stock | Inventory | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-02 | Stock Adjustment List | Inventory | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 2 |
| screen-03 | Stock Adjustment Add | Inventory | 1.5 | 2.0 | 1.5 | 2.0 | 1.5 | **8.5** | 3 |
| screen-04 | Stock Wastage List | Inventory | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 2 |
| screen-05 | Stock Wastage Add | Inventory | 1.5 | 2.0 | 1.5 | 1.5 | 1.0 | **7.5** | 4 |
| screen-06 | Inventory Transit List | Inventory | 2.0 | 2.0 | 1.5 | 1.5 | 0.5 | **7.5** | 3 |
| screen-07 | Inventory Transit Add | Inventory | 2.0 | 2.0 | 1.5 | 1.5 | 1.0 | **8.0** | 3 |
| screen-08 | Inventory Transit View | Inventory | 2.0 | 2.0 | 2.0 | 1.5 | 2.0 | **9.5** | 1 |
| screen-09 | Exceed Min Stock Product | Inventory | 1.5 | 2.0 | 2.0 | 1.5 | 1.5 | **8.5** | 3 |
| screen-10 | Stock Trace | Inventory | 2.0 | 1.5 | 1.5 | 2.0 | 1.0 | **8.0** | 3 |
| screen-11 | Products Add | Product Services | 1.5 | 1.5 | 1.5 | 1.5 | 1.5 | **7.5** | 5 |
| screen-12 | Products Edit | Product Services | 2.0 | 1.5 | 1.5 | 1.5 | 1.0 | **7.5** | 4 |
| screen-13 | Products View | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | **10.0** | 0 |
| screen-14 | Products List | Product Services | 2.0 | 2.0 | 2.0 | 1.5 | 0.5 | **8.0** | 2 |
| screen-15 | Services Add | Product Services | 2.0 | 1.5 | 1.5 | 2.0 | 1.5 | **8.5** | 3 |
| screen-16 | Services Edit | Product Services | 2.0 | 1.5 | 1.5 | 1.0 | 1.5 | **7.5** | 4 |
| screen-17 | Services List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 2 |
| screen-18 | UOM List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 2 |
| screen-19 | UOM Add | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-20 | UOM Edit | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-21 | Bundle Configuration Add | Product Services | 1.5 | 1.5 | 2.0 | 2.0 | 1.0 | **8.0** | 3 |
| screen-22 | Bundle Configuration Edit | Product Services | 1.5 | 1.5 | 2.0 | 2.0 | 1.5 | **8.5** | 3 |
| screen-23 | Bundle Configuration List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 1 |
| screen-24 | HSN Code Add | Product Services | 2.0 | 2.0 | 1.5 | 2.0 | 1.5 | **9.0** | 2 |
| screen-25 | HSN Code Edit | Product Services | 2.0 | 2.0 | 1.5 | 2.0 | 1.5 | **9.0** | 2 |
| screen-26 | HSN Code List | Product Services | 2.0 | 2.0 | 1.5 | 2.0 | 1.0 | **8.5** | 2 |
| screen-27 | Tax Group Add | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-28 | Tax Group Edit | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-29 | Tax Group List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 2 |
| screen-30 | Tax Add | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 2 |
| screen-31 | Tax Edit | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 2 |
| screen-32 | Tax List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 2 |
| screen-33 | Category Add | Product Services | 2.0 | 1.5 | 1.5 | 2.0 | 1.5 | **8.5** | 3 |
| screen-34 | Category Edit | Product Services | 2.0 | 1.5 | 1.5 | 2.0 | 1.5 | **8.5** | 3 |
| screen-35 | Category List | Product Services | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 1 |
| screen-36 | Delivery Challan Add | Product Services | 1.5 | 1.5 | 1.5 | 2.0 | 1.5 | **8.0** | 4 |
| screen-37 | Delivery Challan Edit | Product Services | 1.5 | 1.5 | 2.0 | 1.5 | 1.0 | **7.5** | 4 |
| screen-38 | Delivery Challan List | Product Services | 1.5 | 2.0 | 1.5 | 2.0 | 1.0 | **8.0** | 3 |
| screen-39 | Purchase Invoice Add | Purchase | 1.5 | 1.5 | 0.5 | 1.5 | 1.0 | **6.0** | 6 |
| screen-40 | Purchase Invoice Edit | Purchase | 1.5 | 1.5 | 1.0 | 1.5 | 1.0 | **6.5** | 5 |
| screen-41 | Purchase Invoice List | Purchase | 2.0 | 2.0 | 2.0 | 1.5 | 1.0 | **8.5** | 3 |
| screen-42 | Purchase Invoice View | Purchase | 1.5 | 1.5 | 1.0 | 1.5 | 1.5 | **7.0** | 5 |
| screen-43 | Purchase Payment Add | Purchase | 1.5 | 1.5 | 1.5 | 1.5 | 1.5 | **7.5** | 5 |
| screen-44 | Purchase Payment List | Purchase | 2.0 | 2.0 | 2.0 | 1.5 | 0.5 | **8.0** | 3 |
| screen-45 | Purchase Payment View | Purchase | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | **10.0** | 0 |
| screen-46 | Purchase Payment Return Add | Purchase | 2.0 | 2.0 | 1.5 | 1.5 | 1.5 | **8.5** | 3 |
| screen-47 | Purchase Payment Return List | Purchase | 2.0 | 2.0 | 2.0 | 1.5 | 1.0 | **8.5** | 4 |
| screen-48 | Purchase Payment Return View | Purchase | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | **10.0** | 0 |
| screen-49 | Good Received Note Add | Purchase | 2.0 | 2.0 | 1.5 | 2.0 | 1.0 | **8.5** | 3 |
| screen-50 | Good Received Note Edit | Purchase | 2.0 | 2.0 | 1.5 | 2.0 | 1.0 | **8.5** | 2 |
| screen-51 | Good Received Note List | Purchase | 2.0 | 2.0 | 1.5 | 2.0 | 1.0 | **8.5** | 3 |
| screen-52 | Good Received Note View | Purchase | 2.0 | 2.0 | 2.0 | 2.0 | 1.5 | **9.5** | 1 |
| screen-53 | Purchase Order List | PurchaseOrder | 2.0 | 2.0 | 2.0 | 1.5 | 1.0 | **8.5** | 3 |
| screen-54 | Purchase Order Add | PurchaseOrder | 1.5 | 2.0 | 1.0 | 2.0 | 1.0 | **7.5** | 5 |
| screen-55 | Purchase Order View | PurchaseOrder | 2.0 | 2.0 | 1.5 | 1.5 | 2.0 | **9.0** | 3 |
| screen-56 | Customer List | SalesModule | 1.5 | 1.5 | 2.0 | 1.5 | 1.0 | **7.5** | 4 |
| screen-57 | Customer Add | SalesModule | 2.0 | 2.0 | 1.0 | 2.0 | 1.5 | **8.5** | 3 |
| screen-58 | Customer Edit | SalesModule | 2.0 | 2.0 | 1.0 | 2.0 | 1.5 | **8.5** | 3 |
| screen-59 | Customer View | SalesModule | 1.5 | 2.0 | 1.5 | 1.5 | 1.0 | **7.5** | 4 |
| screen-60 | Sales Estimate List | SalesModule | 2.0 | 2.0 | 2.0 | 1.5 | 1.0 | **8.5** | 3 |
| screen-61 | Sales Estimate Add | SalesModule | 2.0 | 2.0 | 1.0 | 2.0 | 1.0 | **8.0** | 4 |
| screen-62 | Sales Estimate Edit | SalesModule | 2.0 | 2.0 | 1.0 | 2.0 | 1.0 | **8.0** | 3 |
| screen-63 | Sales Estimate View | SalesModule | 2.0 | 2.0 | 1.5 | 1.5 | 2.0 | **9.0** | 2 |
| screen-64 | Sales Order List | SalesModule | 2.0 | 1.5 | 2.0 | 1.5 | 1.0 | **8.0** | 3 |
| screen-65 | Sales Order Add | SalesModule | 1.5 | 2.0 | 1.0 | 2.0 | 1.0 | **7.5** | 3 |
| screen-66 | Sales Order Edit | SalesModule | 1.5 | 2.0 | 1.0 | 2.0 | 1.0 | **7.5** | 3 |
| screen-67 | Sales Order View | SalesModule | 1.5 | 2.0 | 1.5 | 2.0 | 2.0 | **9.0** | 2 |
| screen-68 | Sales Invoice List | SalesModule | 1.5 | 1.0 | 1.5 | 1.5 | 1.0 | **6.5** | 6 |
| screen-69 | Sales Invoice Add | SalesModule | 1.5 | 1.5 | 1.0 | 1.0 | 1.0 | **6.0** | 6 |
| screen-70 | Sales Invoice Edit | SalesModule | 1.5 | 1.5 | 1.0 | 1.0 | 1.0 | **6.0** | 6 |
| screen-71 | Sales Invoice View | SalesModule | 1.5 | 1.5 | 1.0 | 1.5 | 1.5 | **7.0** | 5 |
| screen-72 | Sales Invoice Duplicate | SalesModule | 1.5 | 1.5 | 1.0 | 1.0 | 1.0 | **6.0** | 5 |
| screen-73 | Sales Payment List | SalesModule | 1.5 | 1.5 | 2.0 | 1.5 | 0.5 | **7.0** | 2 |
| screen-74 | Sales Payment Add | SalesModule | 2.0 | 2.0 | 2.0 | 1.5 | 1.5 | **9.0** | 2 |
| screen-75 | Sales Payment View | SalesModule | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | **10.0** | 0 |
| screen-76 | Sales Payment Return List | SalesModule | 2.0 | 1.5 | 2.0 | 1.5 | 1.0 | **8.0** | 2 |
| screen-77 | Sales Payment Return Add | SalesModule | 2.0 | 2.0 | 1.5 | 1.5 | 1.5 | **8.5** | 4 |
| screen-78 | Sales Payment Return View | SalesModule | 2.0 | 2.0 | 2.0 | 2.0 | 2.0 | **10.0** | 0 |
| screen-79 | Customer Sales Invoice Return List | SalesModule | 2.0 | 2.0 | 2.0 | 2.0 | 1.0 | **9.0** | 2 |
| screen-80 | Customer Sales Invoice Add | SalesModule | 1.5 | 2.0 | 1.5 | 2.0 | 1.0 | **8.0** | 5 |
| screen-81 | Customer Sales Invoice Edit | SalesModule | 1.5 | 2.0 | 1.0 | 2.0 | 1.0 | **7.5** | 4 |
| screen-82 | Customer Sales Invoice View | SalesModule | 2.0 | 2.0 | 1.5 | 2.0 | 2.0 | **9.5** | 4 |

## Section 6 — Screen-by-Screen QA & UI/UX Review (Lowest Score to Highest Score)

### 1. screen-39 — Purchase Invoice Add (Purchase) — **6.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `0.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`13`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-39](audit/screenshots/screen-39-viewport.png) | Full-page: `audit/screenshots/screen-39-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Content area > Date picker, Item Table expand/info/row-action buttons, and 'Add New Customer' link | DOM signals report smallTargets(<36px)=13, including 10 content-area targets under 36px: 'Add New Customer' (118x20px), 'Choose date, selected date is Dec 11, 2026' (28x28px), 'expand all' (20x20px), 'expand row' (20x20px), 'Info' (26x26px), and 16x16px 'BUTTON' controls. | Increase interactive icon/button hit areas to at least 36x36px and replace generic 'BUTTON' labels with descriptive aria-labels. |
| [Spelling/Copy] | High | Content area > Form card > Bill From * field helper link | Under 'Bill From *' (placeholder 'Vendor Details...'), the action link reads 'Add New Customer' instead of 'Add New Vendor' on a Purchase Invoice screen. | Rename the link to 'Add New Vendor' (or 'Add New Supplier') to match the Purchase Invoice context. |
| [Spelling/Copy] | Medium | Content area > Form card > Discount checkbox, Payment Terms, Item Table header, and Summary panel | Multiple UI copy defects: 'Is Flatted Discount' (non-standard wording for 'Is Flat Discount'), empty currency parentheses in 'GRAND TOTAL():' and 'Grand Total():', 'Due On Receipt days' in Payment Terms dropdown, and 'DISC.AMOUNT' missing a space after the period. | Update labels to 'Is Flat Discount', 'GRAND TOTAL(₹):' / 'Grand Total(₹):', 'Due On Receipt', and 'DISC. AMOUNT'. |
| [Alignment] | Low | Content area > Item Table right edge and Summary panel right column | The '+' and '×' row action buttons sit outside the Item Table's right border without a header, and in the bottom Summary panel the 'Round off:' input box shifts left relative to the right-aligned totals above it. | Place row action buttons inside a bordered 'ACTION' column and align the 'Round off:' input's right edge with the summary values above. |
| [Spacing] | Low | Content area > Item Table header > DISC.AMOUNT column | In the Item Table header, 'DISC.AMOUNT' has no right horizontal padding and touches the vertical border separating it from 'ROW TOTAL'. | Add horizontal cell padding (e.g., 8px-12px) or widen the 'DISC.AMOUNT' column so the header text does not touch the border. |
| [Visual/Media] | Low | Content area > Form card input fields | Editable fields like 'Bill From *', 'Address', 'Invoice No *', and 'Tax No' use a gray background fill while 'Invoice Date *', 'Payment Terms', and 'Cost Center *' use white, making editable vs. disabled/read-only fields ambiguous. | Standardize editable input backgrounds to white and reserve gray backgrounds strictly for disabled/read-only fields like 'Purchase ID'. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Fix the domain copy error 'Add New Customer' -> 'Add New Vendor', 'Is Flatted Discount' -> 'Is Flat Discount', and populate the currency symbol in 'GRAND TOTAL():'.
  - Increase Item Table icon buttons (16px-26px) and date picker (28px) to at least 36x36px with descriptive aria-labels.
  - Add right padding to the 'DISC.AMOUNT' header and move '+' / '×' row actions inside a dedicated 'ACTION' column.

### 2. screen-69 — Sales Invoice Add (SalesModule) — **6.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`13`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-69](audit/screenshots/screen-69-viewport.png) | Full-page: `audit/screenshots/screen-69-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Form date pickers, 'Add New Customer' link, and line-items table controls | DOM reports 13 small targets (<36px), including content-area controls: 'Add New Customer' (118x20), two 'Choose date' buttons (28x28), 'expand all' (20x20), 'expand row' (20x20), and two 16x16 row action buttons with generic accessible name 'BUTTON'. | Increase interactive target hit areas to at least 36x36px and provide descriptive aria-labels (e.g., 'Add item row', 'Remove item row') instead of 'BUTTON'. |
| [Spelling/Copy] | High | Totals summary card | Summary card displays empty parentheses in 'GRAND TOTAL():' and 'Grand Total():' with no currency symbol, and casing is inconsistent between the two labels. | Populate the currency symbol consistently (e.g., 'Grand Total (₹):') and unify label casing. |
| [Alignment] | Medium | Totals summary card and line-items table right edge | The 'Round off:' numeric input box is wider and offset from the right-aligned currency values ('0.00') above and below it, and the '+' and '×' row action icons float outside the right border of the line-items table without a column header. | Right-align the 'Round off:' input width with the summary value column and place row action icons inside a dedicated table column. |
| [Spelling/Copy] | Medium | Sales Invoice Add form fields, line-items table header, and Attachment section | Form labels use 'Po Date' and 'Po Number' instead of uppercase 'PO', checkbox label reads 'Is Flatted Discount' instead of 'Is Flat Discount', table header reads 'DISC.AMOUNT' without a space, and attachment helper reads '2 Mb Max' instead of '2 MB Max'. | Update labels to 'PO Date', 'PO Number', 'Is Flat Discount', 'DISC. AMOUNT', and '2 MB Max'. |
| [Visual/Media] | Medium | Top invoice metadata form grid | Editable searchable inputs ('Bill To *', 'Payee', 'Consignee', 'Sales Person Name', 'Tag', 'Agent Name') use the same gray background fill as read-only/disabled fields ('Invoice No', 'Address', 'Tax No'), making editable state unclear. | Apply a white background to all interactive/editable inputs and reserve gray fills strictly for read-only/disabled fields. |
| [Spacing] | Low | Bottom form section (Customer Notes & Attachment) | Large horizontal gap between 'Customer Notes' and 'Attachment' leaves 'Attachment' floating mid-row rather than aligned with the form grid. | Use a balanced 2-column grid for 'Customer Notes' and 'Attachment' aligned to the container edges. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Differentiate editable searchable fields from read-only fields using clear white backgrounds and consistent border states.
  - Replace generic 'BUTTON' labels on 16x16 row action icons with descriptive aria-labels and enlarge touch targets to >=36px.
  - Fix the missing currency symbol in 'GRAND TOTAL():' and align the 'Round off:' input with the summary column.

### 3. screen-70 — Sales Invoice Edit (SalesModule) — **6.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/edit/43
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`13`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-70](audit/screenshots/screen-70-viewport.png) | Full-page: `audit/screenshots/screen-70-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date pickers and line-items table controls | DOM reports 13 small targets (<36px), including content-area controls: three 'Choose date' buttons (28x28), 'expand all' (20x20), 'expand row' (20x20), and two 16x16 row action buttons labeled 'BUTTON'. | Increase hit areas of date pickers, expand buttons, and row action buttons to >=36px and assign descriptive aria-labels to the row action buttons. |
| [Alignment] | Medium | Totals summary card and line-items table | The 'Round off:' input box is misaligned relative to the right-aligned '₹.0.00' values above and below it, and the '+' and '×' row action icons float outside the line-items table border. | Align the 'Round off:' input with the summary column and move row actions into a dedicated table column. |
| [Spelling/Copy] | Medium | Edit form fields, line-items table header, Attachment section, and Totals summary card | Form labels use 'Po Date' and 'Po Number', checkbox reads 'Is Flatted Discount', table header reads 'DISC.AMOUNT', attachment helper reads '2 Mb Max', and summary labels 'GRAND TOTAL(₹):' / 'Grand Total(₹):' lack a space before '(₹)' and use inconsistent casing. | Update copy to 'PO Date', 'PO Number', 'Is Flat Discount', 'DISC. AMOUNT', '2 MB Max', and 'Grand Total (₹):'. |
| [Truncation/Overflow] | Medium | 'Bill To *' input field | The selected customer value in 'Bill To *' ('Test Cust mxi5j1 (9930861470, Josefa.Waters@hotm...') is truncated with an ellipsis before the magnifying glass icon. | Allow wider input space, show email in a secondary helper line/tooltip, or wrap customer details cleanly. |
| [Visual/Media] | Medium | Totals summary card and top metadata form grid | Summary breakdown renders a stray period after the rupee symbol ('₹.0.00' on Sub Total, Discount, Tax, Insurance Charge, Packing Charge, Grand Total) while 'GRAND TOTAL(₹):' displays '0.00' without '₹' and 'Round off:' places '₹' outside the input; searchable inputs also share gray fills with read-only fields. | Standardize currency formatting to '₹0.00' without the stray period and use white backgrounds for editable searchable inputs. |
| [Spacing] | Low | Bottom form section (Customer Notes & Attachment) | Large horizontal gap between 'Customer Notes' and 'Attachment' leaves 'Attachment' floating mid-row. | Align 'Customer Notes' and 'Attachment' in a balanced 2-column layout. |

- **Scope for UX Improvement:**
  - Remove the stray period from '₹.0.00' currency values and format all totals consistently.
  - Display full customer contact details without truncating the email inside 'Bill To *'.
  - Enlarge small interactive controls (<36px) and replace generic 'BUTTON' accessible names with descriptive labels.

### 4. screen-72 — Sales Invoice Duplicate (SalesModule) — **6.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/salesinvoice/1/duplicate/6
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`18`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-72](audit/screenshots/screen-72-viewport.png) | Full-page: `audit/screenshots/screen-72-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date pickers and line-items table controls | DOM reports 18 small targets (<36px), including content-area controls: two 'Choose date' buttons (28x28), 'expand all' (20x20), three 'expand row' buttons (20x20), and multiple 16x16 row action buttons labeled 'BUTTON'. | Enlarge interactive targets to >=36px and provide descriptive aria-labels (e.g., 'Add item row', 'Remove item row') instead of 'BUTTON'. |
| [Alignment] | Medium | Totals summary card and line-items table | The 'Round off:' input box ('0.35') is misaligned with the right-aligned summary amounts above and below it, and the '+' and '×' row action icons float outside the line-items table border. | Align the 'Round off:' input with the summary value column and place row action icons inside a dedicated table column. |
| [Spelling/Copy] | Medium | Page header, form fields, line-items table header, Attachment section, and Totals summary card | Page heading reads 'Sales Invoice' instead of 'Sales Invoice Duplicate' (unlike 'Sales Invoice Add', 'Sales Invoice Edit', 'Sales Invoice View'); form labels use 'Po Date' and 'Po Number', 'Is Flatted Discount', 'DISC.AMOUNT', '2 Mb Max', and 'GRAND TOTAL(₹):' / 'Grand Total(₹):' with inconsistent casing and missing space. | Update page heading to 'Sales Invoice Duplicate' and fix labels to 'PO Date', 'PO Number', 'Is Flat Discount', 'DISC. AMOUNT', '2 MB Max', and 'Grand Total (₹):'. |
| [Visual/Media] | Medium | Totals summary card and top metadata form grid | Summary breakdown displays a stray period after the rupee symbol and omits thousands separators ('₹.4095.35', '₹.4710.00'), while 'GRAND TOTAL(₹):' shows '4710.00' without '₹'; searchable inputs also use gray fills indistinguishable from read-only fields. | Format all currency values consistently (e.g., '₹4,710.00') without '₹.' and apply white backgrounds to editable searchable inputs. |
| [Spacing] | Low | Bottom form section (Customer Notes & Attachment) | Large horizontal gap between 'Customer Notes' and 'Attachment' leaves 'Attachment' floating mid-row. | Use a balanced 2-column grid for 'Customer Notes' and 'Attachment'. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Change the page heading from 'Sales Invoice' to 'Sales Invoice Duplicate' to clearly indicate the duplicate workflow.
  - Fix currency formatting ('₹.4710.00' -> '₹4,710.00') and standardize editable vs read-only input background colors.
  - Increase target sizes of date pickers, expand controls, and 16x16 row action buttons to >=36px with descriptive aria-labels.

### 5. screen-68 — Sales Invoice List (SalesModule) — **6.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/list/page/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`58`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-68](audit/screenshots/screen-68-viewport.png) | Full-page: `audit/screenshots/screen-68-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Columns toolbar button and table row controls | DOM signals report smallTargets(<36px)=58, including the 'Columns' toolbar button (30x30) and over 50 unlabeled 'BUTTON' elements (32x32 each); additionally, color-only row differentiation (red/green/black text) fails non-color status perception. | Increase all interactive buttons/checkbox targets to >=36x36px, add descriptive aria-labels to the 32x32 'BUTTON' elements, and pair row colors with explicit text status badges. |
| [Truncation/Overflow] | High | Sales Invoice data table (rightmost column) | The rightmost visible table column header is clipped to 'T...' (likely 'TOTAL') and every invoice amount in that column is truncated mid-number at the right edge of the table (e.g., '₹ 2,01,4...', '₹ 87,6...', '₹ 6,19,56,1...'), cutting off trailing digits and any subsequent columns (such as Status or Actions). | Reduce column widths/horizontal padding, hide or shrink the unused 'TAG' column, or enable a clear horizontal scroll indicator so the Total and Action columns fit within the 1440px viewport without clipping. |
| [Spacing] | Medium | Sales Invoice data table columns | Excessive horizontal spacing between 'INVOICE NO', 'COMPANY', 'CUSTOMER', 'AREA', and a wide completely empty 'TAG' column pushes the amount column off the right edge of the table container. | Tighten column min-widths and distribute available width proportionally based on content length. |
| [Visual/Media] | Medium | Sales Invoice data table rows | Table rows encode status solely via text color (red, green, and black rows) with no visible status badge, column, or legend in the visible viewport. | Add a visible Status badge column (e.g., 'Overdue', 'Paid', 'Pending') within the unclipped table width so status is not conveyed by color alone. |
| [Alignment] | Low | Sales Invoice data table right edge vs KPI summary card | Clipping of the rightmost 'T...' column breaks the table's right-edge alignment against the KPI summary card above it. | Ensure the table's rightmost column aligns cleanly with the right edge of the KPI summary card container. |
| [Spelling/Copy] | Low | KPI summary bar and data table currency cells | The third KPI card uses awkward phrasing 'Coming Due Within 30 Days', and currency formatting is inconsistent between the KPI cards ('INR 1,44,531.00', 'INR 0.00') and the table rows ('₹ 2,01,4...'). | Change 'Coming Due Within 30 Days' to 'Due Within 30 Days' and use a consistent currency format ('₹' or 'INR') across KPI cards and table cells. |

- **Scope for UX Improvement:**
  - Rebalance table column widths (especially the empty 'TAG' column) so the Total, Status, and Actions columns fit cleanly inside the 1440px viewport without mid-number clipping.
  - Add explicit status badges ('Overdue', 'Paid', etc.) instead of relying solely on red/green/black row text color.
  - Increase the 'Columns' button (30x30) and row 'BUTTON' controls (32x32) to >=36x36px with descriptive aria-labels, and unify 'INR' vs '₹' currency formatting.

### 6. screen-40 — Purchase Invoice Edit (Purchase) — **6.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseinvoice/1/edit/7
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`21`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-40](audit/screenshots/screen-40-viewport.png) | Full-page: `audit/screenshots/screen-40-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Content area > Date pickers and Item Table action/expand/info buttons | DOM signals report smallTargets(<36px)=21, including 18 content-area targets under 36px: two 'Choose date, selected date is Nov 23, 2026' buttons (28x28px), 'expand all' (20x20px), multiple 'expand row' buttons (20x20px), multiple 'Info' buttons (26x26px), plus small row action buttons. | Expand touch/click targets for date pickers, expand toggles, info icons, and row action buttons to at least 36x36px. |
| [Spelling/Copy] | Medium | Content area > Discount checkbox, Item Table rows/header, and Summary panel | UI copy issues: 'Is Flatted Discount' checkbox label (should be 'Is Flat Discount'), period after Rupee symbol in summary totals ('₹.70000.00', '₹.0.00', '₹.3500.00', '₹.73500.00'), 'HSN Code:8708' missing a space after the colon, and 'DISC.AMOUNT' missing a space after the period. | Change to 'Is Flat Discount', format currency consistently without the period ('₹70,000.00' or '₹ 70000.00'), and add spaces in 'HSN Code: 8708' and 'DISC. AMOUNT'. |
| [Alignment] | Low | Content area > Item Table right edge and Summary panel right column | Row action buttons ('+' and '×') sit outside the Item Table's right border with no column header, and in the Summary panel the '₹' symbol next to the 'Round off:' input is misaligned from the currency values above it. | Move row action buttons into a bordered 'ACTION' column and align the 'Round off:' input and '₹' prefix with the summary column above. |
| [Spacing] | Low | Content area > Item Table header > DISC.AMOUNT column | In the Item Table header, 'DISC.AMOUNT' has zero right padding and touches the vertical column divider before 'ROW TOTAL'. | Add horizontal padding to header cells or widen the 'DISC.AMOUNT' column. |
| [Visual/Media] | Low | Content area > Form card > Invoice Prefix and TCS dropdowns | 'Invoice Prefix' and 'TCS' dropdowns appear with muted gray fills similar to read-only 'Purchase ID', whereas other active fields use white backgrounds. | Use consistent styling to clearly differentiate disabled/read-only fields from active dropdowns. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Increase all Item Table icon buttons (20px-26px) and date-picker buttons (28px) to at least 36x36px for accessible hit targets.
  - Standardize currency formatting in the Summary panel (remove '₹.' period) and fix 'Is Flatted Discount' -> 'Is Flat Discount'.
  - Add right padding to 'DISC.AMOUNT' and include '+' / '×' row actions inside a bordered 'ACTION' column.

### 7. screen-73 — Sales Payment List (SalesModule) — **7.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepayment/list/page/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `0.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`58`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-73](audit/screenshots/screen-73-viewport.png) | Full-page: `audit/screenshots/screen-73-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns' button), row action buttons, and pagination controls | 55 content-area interactive targets are below 36px (58 total minus 3 shared shell buttons), including the 'Columns' button (30x30px) and numerous row action buttons (32x32px) that also lack descriptive accessible labels (reported as generic 'BUTTON'). | Increase button hit targets to at least 36x36px (ideally 40x40px) and add descriptive aria-label attributes (e.g., 'View payment 114') to all icon-only row action buttons. |
| [Truncation/Overflow] | High | Data table header and rightmost column area | Table column headers 'TOTAL AMOUN...', 'USED AMOUN...', and 'BALANCE AM...' are truncated with ellipses, and the rightmost 'BALANCE AM...' column along with its cell values ('₹ 0.0...', '₹ 2,000.0...') is clipped at the right edge of the table container, pushing any subsequent action/status columns off-screen. | Reduce horizontal padding/minimum column widths or enable responsive column wrapping/visible horizontal scrolling so all columns and currency values fit cleanly within the 1440px container. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add a visible horizontal scroll indicator or sticky action column when the table overflows horizontally so users know more columns exist to the right.
  - Right-align numeric column headers ('TOTAL AMOUNT', 'USED AMOUNT', 'BALANCE AMOUNT') to match their right-aligned currency values.
  - Add quick filter chips (e.g., Date Range, Payment Mode, Status) above the table alongside the Search bar to speed up payment lookup.

### 8. screen-42 — Purchase Invoice View (Purchase) — **7.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/1/view/7
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-42](audit/screenshots/screen-42-viewport.png) | Full-page: `audit/screenshots/screen-42-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Spelling/Copy] | High | Invoice card ribbon, invoice summary/totals, Timeline card, and Payable card | Corner status ribbon reads 'PARTIALLYPAID' without a space between words; currency amounts across the header and totals table use an extraneous period ('₹.48,500.00', '₹.25,000.00', '₹.70,000.00', '₹.73,500.00') while the Payable card uses '₹25000.00' without comma grouping; Payable card exposes raw snake_case identifier 'advance_allotment' ('was made by advance_allotment.'); Timeline label 'Last Sent on:' has inconsistent casing vs 'Created On:'; and 'Purchase ID : 7' has an extra space before the colon. | Change ribbon text to 'PARTIALLY PAID', standardize currency formatting to '₹ 48,500.00' (or '₹48,500.00') everywhere, map 'advance_allotment' to 'Advance Allotment', capitalize 'Last Sent On:', and remove the space before the colon in 'Purchase ID: 7'. |
| [Accessibility] | Medium | Payable card action links/buttons | DOM signals report smallTargets(<36px)=5, including content-area action buttons 'Remove Payment' (139x20px) and 'Print' (57x20px) in the Payable card, which are well below the 36px minimum target height. | Increase the height/padding of 'Remove Payment' and 'Print' buttons to at least 36px. |
| [Alignment] | Low | Invoice metadata grid below company contact details | The left half of the 2-column bordered metadata box (next to 'Purchase ID: 7 / Invoice Date / Payment Due / Invoice No') is completely empty, creating an unbalanced layout. | Either populate the left cell with relevant vendor/order metadata or collapse the metadata table to a right-aligned block without an empty bordered cell. |
| [Spacing] | Low | Top-left corner ribbon on invoice card | 'PARTIALLYPAID' text sits tightly against the edges of the diagonal corner ribbon with minimal padding. | Widen the corner ribbon slightly or reduce font size/letter-spacing and add 'PARTIALLY PAID' spacing for comfortable padding. |
| [Visual/Media] | Low | Invoice document card | The empty bordered left cell in the metadata table and the cramped diagonal ribbon detract from the otherwise clean invoice document layout. | Remove the empty left table border and refine the status badge into a clean pill or properly padded ribbon. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Standardize currency formatting ('₹ 48,500.00') and replace raw enum strings like 'advance_allotment' with human-readable labels across all invoice and payment widgets.
  - Replace the cramped 'PARTIALLYPAID' corner ribbon with a legible status pill next to the invoice title and remove the empty left cell in the metadata table.

### 9. screen-71 — Sales Invoice View (SalesModule) — **7.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesinvoice/1/view/6
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.0/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-71](audit/screenshots/screen-71-viewport.png) | Full-page: `audit/screenshots/screen-71-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Spelling/Copy] | High | Invoice Declaration footer and right-hand Timeline card | The Declaration at the bottom of the Sales Invoice states 'We declare that this estimate shows the actual price of the goods...', incorrectly referring to the invoice as an 'estimate'; the right-hand card heading reads 'Time line' as two words. | Change 'this estimate' to 'this invoice' in the Declaration and 'Time line' to 'Timeline'. |
| [Accessibility] | Medium | 'Payable' card action bar and bottom 'Attachments' tab | DOM reports 6 small targets (<36px), including three 20px-tall content-area buttons: 'Remove Payment' (139x20), 'Print' (57x20), and 'Attachments' (90x20). | Increase vertical padding/hit area of 'Remove Payment', 'Print', and 'Attachments' buttons to at least 36px height. |
| [Visual/Media] | Medium | Invoice totals table, 'Payment Status' card, and 'Payable' card | Currency values display a stray period after the rupee symbol in 'Payment Status' and the invoice totals ('₹.4,505.11', '₹.0.00', '₹.204.77', '₹.409.54', '₹.0.11'), whereas the 'Payable' card displays '₹4505.11' without a period or thousands comma. | Standardize all currency amounts to a single format (e.g., '₹4,505.11') without the stray period. |
| [Alignment] | Low | Invoice header metadata table | The 2-column bordered metadata box below the company header has its entire left half completely empty while 'Invoice No', 'Invoice Date', 'Payment Due', and 'Sales Person' sit in the right half. | Remove the unused left cell or populate it with relevant invoice/billing metadata so the box is balanced. |
| [Spacing] | Low | Invoice metadata table and bottom Attachments section | Excess empty vertical space surrounds 'No attachments available' in the 'Attachments' section, alongside the large blank left cell in the metadata table. | Reduce vertical padding in the empty Attachments state and compact the metadata table layout. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Update the invoice Declaration copy from 'this estimate' to 'this invoice' and fix 'Time line' to 'Timeline'.
  - Standardize currency formatting across the invoice table, 'Payment Status', and 'Payable' cards (remove '₹.' stray period).
  - Increase the height of 'Remove Payment', 'Print', and 'Attachments' interactive targets to >=36px.

### 10. screen-56 — Customer List (SalesModule) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`59`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-56](audit/screenshots/screen-56-viewport.png) | Full-page: `audit/screenshots/screen-56-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar and row/pagination buttons | DOM signals report smallTargets(<36px)=59 total (56 in the content area): 'Columns' (30x30px), 'CSV' (30x30px), and ~54 row/pagination buttons (32x32px) with generic accessible label 'BUTTON'. | Resize toolbar and pagination/action buttons to at least 36x36px and provide descriptive aria-labels instead of 'BUTTON'. |
| [Truncation/Overflow] | High | Data table header and body cells | Column header 'COMPANY NAME' is truncated with an ellipsis as 'COMPANY NA...', and cell values in 'NAME', 'EMAIL', and 'CITY' (e.g., 'CU039 Secondary Pho', 'CU048 Email Whatsap', 'CU130 Edit Seed Custo', 'sakthiroopini@stutzen.i', 'RAJAPALA') are clipped at column/right edges without ellipsis. | Apply 'text-overflow: ellipsis' consistently or allocate wider column widths and horizontal scrolling so headers and cell values are not abruptly cut off. |
| [Alignment] | Medium | Data table 'EMAIL' and 'PHONE' columns | Long email values in the 'EMAIL' column (e.g., 'maxdata@example.com' in rows 82/112) touch or nearly collide with the adjacent 'PHONE' column values ('maxdata@example.com9930411802'). | Enforce horizontal cell padding and text truncation within the 'EMAIL' column so values never visually collide with the 'PHONE' column. |
| [Spacing] | Medium | Data table body cells | Insufficient horizontal gutter/padding between 'NAME', 'EMAIL', and 'PHONE' columns causes adjacent text strings to crowd each other on longer entries. | Increase horizontal cell padding (e.g., 12-16px) and set explicit minimum column widths. |

- **Clean Categories (None detected):** Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add horizontal cell padding and proper text-overflow ellipsis with hover tooltips for long 'NAME' and 'EMAIL' values so they do not collide with adjacent columns.
  - Make the 'Result Based On Active: Active' filter indicator interactive (clickable chip to clear or toggle status filter) to improve list filtering discoverability.

### 11. screen-54 — Purchase Order Add (PurchaseOrder) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`11`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-54](audit/screenshots/screen-54-viewport.png) | Full-page: `audit/screenshots/screen-54-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date picker, line-items table, and form action buttons | DOM signals report smallTargets(<36px)=11 total (8 in the content area): 'Choose date' (28x28px), 'expand all' (20x20px), 'expand row' (20x20px), two row action 'BUTTON' icons (16x16px, missing descriptive aria-labels), '+ Add More' (86x30px), and 'RESET' (90x32px). | Increase all interactive buttons to at least 36px height/width and add descriptive aria-labels (e.g., 'Add item row', 'Remove item row') to the 16x16px row action buttons. |
| [Alignment] | Medium | Line-items table right edge | The row add ('+') and remove ('x') icon buttons sit outside the right border of the line-items table, floating in whitespace next to 'ROW TOTAL' without an 'Actions' column header. | Add a dedicated 'ACTIONS' column inside the table border to contain the add and remove row buttons. |
| [Spelling/Copy] | Medium | Form body above line-items table | Checkbox label reads 'Is Flatted Discount' instead of 'Is Flat Discount'. | Update the checkbox label copy to 'Is Flat Discount' or 'Flat Discount'. |
| [Spelling/Copy] | Medium | Order summary panel (bottom card) | Both 'GRAND TOTAL():' and 'Grand Total():' display empty parentheses '()' with no currency code inside. | Populate the currency code inside the parentheses (e.g., 'GRAND TOTAL (INR):') or remove the empty parentheses when no currency is selected. |
| [Spelling/Copy] | Low | Form header fields and line-items table header | 'Payment Terms' default option reads 'Due On Receipt days', redundantly appending 'days' to 'Due On Receipt'. In addition, the 'Prefix' placeholder uses 'Po Number' instead of 'PO Number', and the table header 'DISC.AMOUNT' is missing a space after the period. | Change 'Due On Receipt days' to 'Due On Receipt', 'Po Number' to 'PO Number', and 'DISC.AMOUNT' to 'DISC. AMOUNT'. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Place the '+' and 'x' row action buttons inside a proper 'ACTIONS' column within the table border and add tooltips for clarity.
  - Add a sticky or always-visible footer bar for 'RESET' and 'SAVE' so primary form actions are not partially cut off below the 900px viewport fold.

### 12. screen-12 — Products Edit (Product Services) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/edit/54
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-12](audit/screenshots/screen-12-viewport.png) | Full-page: `audit/screenshots/screen-12-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | 'Level Pricing' table ACTION column and form footer ('RESET', 'SAVE') | DOM metrics report smallTargets(<36px)=7; in the content area, the two circular red remove buttons in the 'Level Pricing' table measure 32x32px (<36px) and have generic accessible labels ('BUTTON') instead of descriptive labels, while 'RESET' (90x32px) and 'SAVE' (95x32px) are 32px tall. | Add descriptive aria-labels (e.g., 'Remove Wholesale level pricing', 'Remove Retail level pricing') and increase touch target size to at least 36x36px for the remove buttons, 'RESET', and 'SAVE'. |
| [Visual/Media] | Medium | All editable form fields in Product Edit | Pre-filled editable inputs ('Name', 'SKU', 'MRP', 'Purchase Price', 'Sales Price', 'Min Stock') use a grey background fill that visually resembles disabled/read-only inputs. | Style editable inputs with a white background and distinct border, reserving grey fills for non-editable fields. |
| [Spacing] | Low | Checkbox and radio group sub-grid above 'Upload Photo' | In the checkbox/radio sub-grid, 'List on e-commerce', 'Show this product online', and 'Distributor App Price Type' wrap onto two lines, creating uneven vertical spacing across the two sub-columns. | Widen the toggle columns or align items in a uniform grid so labels remain single-line with consistent vertical spacing. |
| [Spelling/Copy] | Low | 'Hsn/Legal Code *' field and 'Upload Photo' / 'Upload QR' uploaders | 'Hsn/Legal Code *' uses inconsistent casing ('Hsn' instead of 'HSN'), and the file upload hints under 'Upload Photo' and 'Upload QR' read '2 Mb Max' (megabits) instead of '2 MB Max' (megabytes). | Update label to 'HSN/Legal Code *' and change upload helper text to '2 MB Max'. |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow
- **Scope for UX Improvement:**
  - Add an '+ Add Level' button in the 'Level Pricing' section so users can add new pricing tiers after deleting existing ones.
  - Show a live image/QR preview thumbnail and file name/size once a photo or QR code is uploaded, rather than only the '+ Add a new file' dropzone.

### 13. screen-59 — Customer View (SalesModule) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-59](audit/screenshots/screen-59-viewport.png) | Full-page: `audit/screenshots/screen-59-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Overview tab — profile card 'Settings' icon, 'WHAT'S NEXT ?' buttons, and unlabeled 10x10px button | DOM reports smallTargets(<36px)=7, including content-area controls 'Settings' (22x20px), 'New Invoice' (97x32px), 'New Quote' (92x28px), and an unlabeled 10x10px 'BUTTON' lacking an accessible name. | Add an aria-label to the 10x10px button and increase all content-area button hit targets to at least 36x36px. |
| [Alignment] | Medium | Overview tab — 'WHAT'S NEXT ?' card | In the 'WHAT'S NEXT ?' card, 'New Invoice' (97x32px) and 'New Quote' (92x28px) sit side-by-side with mismatched heights (32px vs 28px). | Standardize both action buttons to the same height (e.g., 36px). |
| [Spelling/Copy] | Low | Overview tab — 'WHAT'S NEXT ?' card and 'Basic Information' card | Heading 'WHAT'S NEXT ?' has a stray space before the question mark, and 'Whatsapp No' in 'Basic Information' uses lowercase 'a'. | Change to 'WHAT'S NEXT?' and 'WhatsApp No'. |
| [Visual/Media] | Low | Overview tab — 'Billing Address' card | In the 'Billing Address' card, 'Sales' and 'Purchase' blue-dot indicators appear below 'Postcode' without a field label or relation to billing address, duplicating 'Sales & Purchase' from 'OTHER DETAILS'. | Remove the unlabeled 'Sales' / 'Purchase' indicators from the 'Billing Address' card. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Match 'New Invoice' and 'New Quote' button heights (36px) and remove the extra space in 'WHAT'S NEXT ?'.
  - Eliminate duplicate fields ('Customer Code', 'Customer No', 'Customer Prefix') between 'OTHER DETAILS' and 'Basic Information', and remove the misplaced 'Sales'/'Purchase' tags from 'Billing Address'.
  - Add an accessible aria-label to the 10x10px button and expand the 'Settings' icon button target to at least 36x36px.

### 14. screen-81 — Customer Sales Invoice Edit (SalesModule) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/edit/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`16`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-81](audit/screenshots/screen-81-viewport.png) | Full-page: `audit/screenshots/screen-81-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date picker, Line-item table controls | 13 of the 16 smallTargets(<36px) are in the content area, including 'Choose date, selected date is Nov 14, 2026' (28x28), 'expand all' (20x20), 'expand row' (20x20), 'Info' (26x26), and an icon button with the generic accessible label 'BUTTON' (16x16). | Increase interactive touch/click target sizes to at least 36x36px (or 44x44px) and provide a descriptive aria-label for the button currently labeled 'BUTTON'. |
| [Spelling/Copy] | Medium | Line-item table, Summary card, Attachments section | Multiple copy/formatting inconsistencies in UI chrome: 'Disc.Amount' lacks a space after the period; 'HSN Code:8708' / 'HSN Code:' lacks a space after the colon; 'Grand Total(₹):' in the bottom-right summary lacks a space before '(₹)' (unlike 'Grand Total (₹):' in the center); currency values use '₹.' (e.g., '₹.16190.48', '₹.0.00', '₹.809.52', '₹.17000.00'); 'Round off' displays '-0.00'; and Attachments helper text says '2 Mb Max' (megabits) instead of '2 MB Max'. | Standardize labels to 'Disc. Amount', 'HSN Code: ', 'Grand Total (₹):', '2 MB Max', format currency as '₹16,190.48' (without the trailing dot), and normalize '-0.00' to '0.00'. |
| [Alignment] | Low | Line-item table (rightmost edge) | In the line-item table, the row action buttons (blue '+' and red 'x' circles) float outside the right border of the table without a header cell or table cell border. | Add an 'Actions' column header and cell border for the row action buttons so they align within the table grid. |
| [Alignment] | Low | Summary card (bottom-right) | In the bottom-right summary panel, the 'Round off:' label is shifted left relative to the right-aligned label column ('Sub Total:' through 'Packing Charge:') to accommodate the input box, and 'Grand Total(₹):' is slightly offset. | Align all summary labels to a consistent column or grid track, keeping the 'Round off:' input aligned with the numeric value column. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add a dedicated 'Actions' column to the line-item table and give all row-level icon buttons descriptive aria-labels and at least 36x36px hit areas.
  - Standardize currency formatting ('₹' without trailing period, consistent thousand separators) and normalize negative zero ('-0.00') in the Round off input.
  - Align the 'Round off:' row and 'Grand Total (₹):' row cleanly with the rest of the summary breakdown.

### 15. screen-06 — Inventory Transit List (Inventory) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `0.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`48`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-06](audit/screenshots/screen-06-viewport.png) | Full-page: `audit/screenshots/screen-06-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns') & ACTION column kebab buttons | 45 of the 48 smallTargets(<36px) are in the content area: the 'Columns' toolbar button (30x30px) and every row's 3-dot kebab action button (32x32px). Furthermore, every row action button has the generic accessible label 'BUTTON' in the DOM instead of a descriptive label. | Increase the 'Columns' button and row action kebab buttons to at least 36x36px, and give each row kebab button a unique, descriptive aria-label such as 'Actions for Inventory Transit #41'. |
| [Visual/Media] | Medium | Data table > FROM COST CENTER column & subheader filter text | The 'FROM COST CENTER' column is completely blank across all 41 visible rows, creating a wide empty gap in the middle of the table, and the filter indicator 'Result Based On To Date: 11/12/2026' is styled in bright green like a success alert. | Populate 'FROM COST CENTER' data (which is present on the detail view, e.g., 'Main Branch') or display an em-dash ('—') when empty, and style the filter summary in neutral muted text or a subtle chip. |
| [Spelling/Copy] | Low | Page subheader below 'Inventory Transit' title | The filter summary text reads 'Result Based On  To Date: 11/12/2026' with awkward phrasing/spacing and uses DD/MM/YYYY format ('11/12/2026'), which conflicts with the YYYY/MM/DD format ('2026/12/01') in the table's DATE column. | Reword to 'Filtered by To Date: 2026/12/11' (or match the table's YYYY/MM/DD format) for grammatical clarity and date-format consistency. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Replace the generic 'BUTTON' aria-label on all 3-dot row action buttons with row-specific labels (e.g., 'Actions for transit #41') and enlarge touch targets to >=36x36px.
  - Fix the missing 'FROM COST CENTER' values in the list query so users can see the origin branch without opening each record.
  - Add an inline date-range / status filter control next to Search so users can directly adjust the 'To Date: 11/12/2026' filter shown in the subheader.

### 16. screen-11 — Products Add (Product Services) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/product/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-11](audit/screenshots/screen-11-viewport.png) | Full-page: `audit/screenshots/screen-11-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Bottom-right form footer actions ('RESET', 'SAVE') | DOM metrics report smallTargets(<36px)=5; in the content area, the 'RESET' (90x32px) and 'SAVE' (95x32px) action buttons are 32px tall (<36px minimum target height). | Increase button height from 32px to at least 36px–40px for 'RESET' and 'SAVE'. |
| [Alignment] | Medium | Middle section of Product Add form | 'Sales Price (Without Tax Amount) *' sits alone in the left column with an empty right column cell, and the lower section mixes a 2-column checkbox/radio block on the left with stacked 'Sales Account *' / 'Purchase Account *' fields on the right, leaving unbalanced whitespace. | Pair 'Sales Price (Without Tax Amount) *' with another field or adjust the 2-column grid order, and group boolean toggles into a clean full-width row below account selectors. |
| [Visual/Media] | Medium | All form input and select controls inside the main card | Editable text inputs and select dropdowns use a light-grey fill background with low-contrast borders, making active form fields appear disabled or read-only at a glance. | Use a white (#FFFFFF) background with a clear 1px border for editable inputs, reserving grey backgrounds strictly for disabled/read-only fields. |
| [Spacing] | Low | Checkbox and radio group sub-grid (Sales, Purchase, Has Inventory, Is Ecom, Is Online) | Long checkbox/radio labels ('List on e-commerce', 'Show this product online', 'Distributor App Price Type') wrap onto two lines in narrow sub-columns, creating uneven vertical spacing compared to single-line items ('Can be sold', 'Track stock'). | Give checkbox/radio columns enough width or use consistent row heights so labels stay on one line with uniform vertical rhythm. |
| [Spelling/Copy] | Low | Form fields: Hsn/Legal Code, Purchase Price, Sales Price | Inconsistent label casing and placeholder formatting: 'Hsn/Legal Code *' uses 'Hsn' while its placeholder says 'Select HSN Code'; 'Purchase Price (Without Tax Amount) *' placeholder omits space before parenthesis ('Purchase Price(Without Tax Amount)'); 'Sales Price (Without Tax Amount) *' placeholder omits 'Sales' and space ('Price(Without Tax Amount)'). | Standardize label to 'HSN/Legal Code *' and update placeholders to 'Purchase Price (Without Tax Amount)' and 'Sales Price (Without Tax Amount)'. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Show conditional fields (such as 'Min Stock' when 'Track stock' is checked, or 'Tax' when 'Taxable' is selected) with smooth inline expansion and helper text.
  - Add a 'Save & Add Another' button alongside 'SAVE' and 'RESET' to speed up bulk product entry.

### 17. screen-43 — Purchase Payment Add (Purchase) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseAdvPayReceipt/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-43](audit/screenshots/screen-43-viewport.png) | Full-page: `audit/screenshots/screen-43-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Payment Date picker button and form footer action buttons | DOM signals report smallTargets(<36px)=6, including 3 content-area controls below 36px height: 'Choose date' (34x34px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button heights to at least 36px for the date picker trigger, 'RESET', and 'SAVE' buttons. |
| [Alignment] | Medium | Pending Purchase Order section at bottom-left of form | In the 'Pending Purchase Order' section, the left table card ('Purchase Order Date', 'Code', 'Amount') has a card container with shadow while the adjacent summary fields ('Order No:', 'Order Date:', 'Bill Amount:') sit unstyled outside the card, and 'Purchase Order Date' wraps onto two lines with a wide gap before 'Code'. | Place the summary fields inside a matching container or unified card with the Pending Purchase Order table, and prevent awkward 2-line wrapping on 'Purchase Order Date'. |
| [Spelling/Copy] | Medium | Main form fields ('Customer Name *', 'Accounts *') | On a Purchase Payment Add screen ('Purchase Payment Add' / 'Pending Purchase Order'), the party field is labeled 'Customer Name *' with placeholder 'Customer Details' instead of Vendor/Supplier; and 'Accounts *' / 'Select Accounts' uses plural phrasing for a single-select dropdown. | Rename 'Customer Name' / 'Customer Details' to 'Vendor Name' / 'Vendor Details' (matching the Purchase domain) and change 'Accounts' / 'Select Accounts' to singular 'Account' / 'Select Account'. |
| [Spacing] | Low | Pending Purchase Order table and form footer | There is an overly wide empty gap between 'Purchase Order Date' and 'Code' in the Pending Purchase Order table header, and excessive empty vertical space above the 'RESET' and 'SAVE' buttons. | Distribute column widths evenly in the Pending Purchase Order table and tighten vertical spacing above the form footer actions. |
| [Visual/Media] | Low | 'Accounts *' select field | The 'Accounts *' dropdown chevron is very faint gray compared to the darker chevrons on 'Currency *', 'Mode *', 'Category', and 'Prefix', making an active required field appear disabled. | Apply consistent dark chevron styling across all active select dropdowns. |

- **Clean Categories (None detected):** Truncation/Overflow
- **Scope for UX Improvement:**
  - Update form terminology from 'Customer Name'/'Customer Details' to 'Vendor Name'/'Vendor Details' for domain consistency with Purchase Invoice.
  - Group the 'Pending Purchase Order' table and its 'Order No / Order Date / Bill Amount' summary inside a unified card layout and increase 'Choose date', 'RESET', and 'SAVE' button heights to >=36px.

### 18. screen-05 — Stock Wastage Add (Inventory) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventory/stockwastage/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-05](audit/screenshots/screen-05-viewport.png) | Full-page: `audit/screenshots/screen-05-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main card > Date picker button and form action buttons | Four content-area interactive buttons fall below the 36px minimum touch-target height (out of 7 total smallTargets reported): 'Choose date' (34x34px), '+ Add More' (90x30px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button heights to at least 36px (ideally 36–40px) for 'Choose date', '+ Add More', 'RESET', and 'SAVE', and ensure the delete-row ('×') icon has an explicit aria-label (e.g., 'Remove row 1'). |
| [Alignment] | Medium | Main card > Item Table (right side of row 1) | In the Item Table section, the red circular delete-row ('×') icon button sits outside the right border of the bordered table container rather than inside an Action column. | Add an 'ACTION' column inside the bordered Item Table for the delete-row button so the table's right edge aligns cleanly with the form's 'RESET'/'SAVE' buttons. |
| [Visual/Media] | Medium | Main card > Date input and Item Table row inputs | Placeholder text ('YYYY/MM/DD', 'Product Name', 'Sku', 'Qty') is rendered in very light gray with low visual contrast, and the 'Date' input has a gray filled background that makes it appear disabled or read-only compared to the white Item Table inputs. | Darken placeholder text for legible contrast and use a consistent white input background for the editable Date field. |
| [Spelling/Copy] | Low | Main card > Item Table inputs and action buttons | Table row placeholders and button labels mix casing inconsistently: placeholders read 'Product Name', 'Sku', 'UOM', 'Qty' (while headers are 'PRODUCT NAME', 'SKU', 'UOM', 'QTY'), and '+ Add More' uses Title Case while 'BACK', 'RESET', and 'SAVE' use all-caps. | Standardize placeholder casing (e.g., 'SKU' instead of 'Sku') and button text casing across the form. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Default the Date field to today's date (as done on screen-07) and mark required fields with a red asterisk (*) so users know which inputs are mandatory before submitting.
  - Include a dedicated 'ACTION' column inside the Item Table for the delete-row icon and disable/hide it when only one row remains.
  - Increase all form button heights ('Choose date', '+ Add More', 'RESET', 'SAVE') to at least 36px and darken input placeholder contrast.

### 19. screen-16 — Services Edit (Product Services) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/edit/55
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `1.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-16](audit/screenshots/screen-16-viewport.png) | Full-page: `audit/screenshots/screen-16-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Service Edit form footer action buttons ('RESET', 'SAVE') | smallTargets(<36px)=5 (2 in content area): 'RESET' (90x32px) and 'SAVE' (95x32px) buttons are 32px tall, below the 36px minimum target height. | Increase the height of 'RESET' and 'SAVE' buttons to at least 36px–40px. |
| [Spacing] | Medium | Service Edit form card body | The two-column form grid only spans ~65% of the card width, leaving a large unused empty area on the right side while 'RESET' and 'SAVE' sit at the far bottom-right corner. | Expand the form grid columns to fill the full card width, or constrain the card max-width to match the form container. |
| [Visual/Media] | Medium | Service Edit form card — 'SKU *' field (row 1 right column) | The 'SKU *' value ('1001') is rendered as plain borderless text directly on the white card background with no input container or disabled styling, unlike 'Name *' ('Labour Charges (1001)') and 'Sales Price *' ('87600.00') which render inside bordered inputs. | Render 'SKU' inside a clearly styled read-only/disabled input container (with border and muted background) so it looks intentional and consistent with adjacent form fields. |
| [Spelling/Copy] | Low | Service Edit form card — row 2 left column label | Label 'Hsn/Legal Code *' uses inconsistent title-case 'Hsn' while adjacent acronym labels ('SKU *', 'UOM') and its own placeholder ('Enter HSN Code') use uppercase 'HSN'. | Update the field label to 'HSN/Legal Code *'. |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow
- **Scope for UX Improvement:**
  - Style the non-editable 'SKU' field as a clearly distinguishable read-only/disabled input box so users recognize it is locked rather than missing a form control.
  - Expand the form grid to fill the full card width (or constrain the card max-width) to eliminate the large empty whitespace on the right.
  - Increase 'RESET' and 'SAVE' button heights from 32px to at least 36px–40px for improved click and touch ergonomics.

### 20. screen-37 — Delivery Challan Edit (Product Services) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/edit/7
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-37](audit/screenshots/screen-37-viewport.png) | Full-page: `audit/screenshots/screen-37-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Content area > Date picker icon, '+ Add More', 'RESET', 'SAVE', and row-remove button | DOM signals report smallTargets(<36px)=7, including 4 content-area buttons below 36px height: 'Choose date, selected date is Dec 4, 2026' (34x34px), '+ Add More' (90x30px), 'RESET' (90x32px), and 'SAVE' (95x32px), plus the small inline row-remove icon. | Increase button heights and icon touch targets to at least 36px (ideally 40px-44px) for compliant target sizing. |
| [Alignment] | Low | Content area > Form card > Item Table (right edge of row 1) | In the Item Table section, the red circular row-remove ('×') button sits outside the table's right border in empty space without a column header, leaving the table visually detached from its row action. | Add a dedicated 'ACTION' column inside the Item Table border to contain the row-remove button. |
| [Spacing] | Low | Content area > Form card > Header fields grid | The top form fields ('Date *', 'From Cost Center *', 'To Cost Center *', 'Comments') occupy only the left two-thirds of the card width, leaving a large unused empty column on the right. | Either expand the form grid to 2 full-width columns or balance the fields across the full card width. |
| [Visual/Media] | Low | Content area > Form card > Comments textarea | The 'Comments' textarea has a muted light-gray background fill that resembles a disabled/read-only input, unlike the white backgrounds used for 'Date *' and 'QTY'. | Use a consistent white background for editable inputs/textareas and reserve gray fills for read-only or disabled fields. |

- **Clean Categories (None detected):** Spelling/Copy, Truncation/Overflow
- **Scope for UX Improvement:**
  - Integrate the row-remove ('×') button into a bordered 'ACTION' column inside the Item Table.
  - Increase '+ Add More', 'RESET', 'SAVE', and date-picker icon button heights to at least 36px.
  - Align the 'Comments' textarea background styling with other editable fields and balance the 2-column form grid across the card width.

### 21. screen-65 — Sales Order Add (SalesModule) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`14`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-65](audit/screenshots/screen-65-viewport.png) | Full-page: `audit/screenshots/screen-65-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Bill To link, date-picker triggers, and line-item table controls | DOM signals report smallTargets(<36px)=14, including multiple content-area controls below 36px: 'Add New Customer' link (118x20), three 'Choose date' calendar buttons (28x28), 'expand all' (20x20), 'expand row' (20x20), and an unlabeled 'BUTTON' element (16x16). | Increase interactive touch targets to at least 36x36px (ideally 44x44px) and provide a descriptive aria-label for the unlabeled 16x16 'BUTTON'. |
| [Spelling/Copy] | Medium | Sales Order Add form fields, item table header, and summary card | Multiple UI chrome copy inconsistencies and typos in the form and summary: 'Expiry date' uses lowercase 'd' (vs 'Order Date *', 'Po Date'), 'Po Number' and 'Po Date' use 'Po' instead of 'PO', 'Is Flatted Discount' uses 'Flatted' instead of 'Flat', the item table header 'DISC.AMOUNT' lacks a space after the period, 'GRAND TOTAL():' and 'Grand Total():' render empty parentheses '()', and 'Round off:' uses lowercase 'o'. | Standardize labels to 'Expiry Date', 'PO Number', 'PO Date', 'Flat Discount', 'DISC. AMOUNT', 'Round Off:', and either omit '()' when no currency is selected or display the active currency symbol/code (e.g., 'Grand Total (INR):'). |
| [Alignment] | Low | Line-item table (rightmost edge) | In the line-item table, the circular add ('+') and delete ('x') row action buttons sit outside the table's right border in whitespace, with no corresponding header column. | Add an 'Actions' column inside the bordered table grid so row action buttons align within the table structure. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Populate the currency code/symbol dynamically inside 'GRAND TOTAL():' or remove the empty parentheses when no currency is set.
  - Enlarge the 20x20 table expand icons, 28x28 date-picker buttons, and 16x16 icon button to at least 36x36px for easier pointer/touch interaction.
  - Standardize form label casing and terminology ('Expiry Date', 'PO Number', 'PO Date', 'Flat Discount', 'DISC. AMOUNT', 'Round Off:').

### 22. screen-66 — Sales Order Edit (SalesModule) — **7.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`35`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-66](audit/screenshots/screen-66-viewport.png) | Full-page: `audit/screenshots/screen-66-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Date pickers, flat discount input row, and line-item table controls | DOM signals report smallTargets(<36px)=35, driven by four 28x28 'Choose date' buttons, 'expand all' (20x20), multiple 'expand row' buttons (20x20), and row-level action icons; additionally, the flat discount input row ('%' and '0.00') has no visible field label. | Increase all date-picker, expand, and row action buttons to at least 36x36px, and associate a visible/aria label with the flat discount input controls. |
| [Spelling/Copy] | Medium | Sales Order Edit form fields and bottom summary card | Form and summary labels contain inconsistent casing and typos: 'Expiry date' (lowercase 'd'), 'Po Number' and 'Po Date' ('Po' instead of 'PO'), 'Is Flatted Discount' ('Flatted' instead of 'Flat'), 'Round off:' (lowercase 'o'), 'GRAND TOTAL(₹):'/'Grand Total(₹):' missing a space before '(₹)', and summary values use '₹.' with a trailing period and no thousands separators (e.g., '₹.17921.43', '₹.55019.00'). | Update labels to 'Expiry Date', 'PO Number', 'PO Date', 'Flat Discount', 'Round Off:', 'Grand Total (₹):', and format currency values cleanly as '₹17,921.43' without the period. |
| [Alignment] | Low | Form Row 7-8 and line-item table (rightmost edge) | The 'Is Flatted Discount' checkbox sits in Row 7 column 3, while its associated discount input ('%' dropdown and '0.00') is orphaned alone in Row 8 column 1; additionally, the line-item row '+' and 'x' action buttons sit outside the table's right border. | Place the flat discount '%'/'0.00' input directly adjacent to or beneath the 'Flat Discount' checkbox in the same column, and move row action buttons into an 'Actions' column inside the table border. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Group the 'Flat Discount' checkbox and its '% / value' input together in the same grid cell so their relationship is visually clear.
  - Format currency values consistently with thousands separators and remove the period after '₹' (e.g., '₹55,019.00').
  - Increase the 28x28 date-picker triggers and 20x20 expand buttons to >=36x36px.

### 23. screen-80 — Customer Sales Invoice Add (SalesModule) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/customersalesinvoicereturn/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`12`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-80](audit/screenshots/screen-80-viewport.png) | Full-page: `audit/screenshots/screen-80-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date picker, line-items table controls, and '+ Add More' button | smallTargets(<36px)=12 total; content-area controls below 36px include 'Choose date, selected date is Dec 11, 2026' (28x28px), 'expand all' (20x20px), 'expand row' (20x20px), 'Info' (26x26px), two 'BUTTON' controls (16x16px each), and '+ Add More' (86x30px). | Increase touch-target sizes for all content-area buttons and icon controls to at least 36px. |
| [Accessibility] | High | Right side of line-items table row | Two 16x16px row action buttons ('+' and 'x') have generic accessible names 'BUTTON' instead of descriptive labels. | Add descriptive aria-label attributes such as 'Add line item' and 'Remove line item'. |
| [Alignment] | Medium | Right edge of the line-items table | Row-level add ('+') and remove ('x') icon buttons float outside the right border of the line-items table without a column header. | Place the row action icons inside a dedicated 'Action' column within the table border. |
| [Spelling/Copy] | Low | Line-items table header row | Line-items table column header 'Disc.Amount' is missing a space after the period. | Rename the column header to 'Disc. Amount'. |
| [Spelling/Copy] | Low | Totals summary card | Inconsistent currency and label formatting inside the summary card: 'Grand Total (Rs):' (with space) in the center column vs 'Grand Total(Rs):' (no space) in the bottom-right column, plus 'Rs.0.00' vs 'Rs' next to 'Round off:'. | Standardize to 'Grand Total (Rs):' and consistent 'Rs.' spacing across the summary card. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase touch-target sizes for table and form controls (20x20px expand icons, 16x16px row actions, 26x26px Info, 28x28px date button, 30px '+ Add More') to at least 36px and replace generic 'BUTTON' labels with descriptive aria-labels.
  - Move the row-level '+' and 'x' action buttons into a dedicated 'Action' column inside the line-items table.
  - Standardize copy and currency formatting in the table and summary card ('Disc. Amount', consistent 'Grand Total (Rs):', and consistent 'Rs.' spacing).

### 24. screen-44 — Purchase Payment List (Purchase) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `0.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`58`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-44](audit/screenshots/screen-44-viewport.png) | Full-page: `audit/screenshots/screen-44-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Critical | Table toolbar ('Columns'), row action buttons, and pagination controls | DOM signals report smallTargets(<36px)=58, including content-area 'Columns' button (30x30px) and dozens of 32x32px row action and pagination buttons labeled generically as 'BUTTON'. | Increase all row action, pagination, and toolbar buttons to at least 36x36px and assign descriptive aria-labels (e.g., 'View payment 94', 'Next page') instead of 'BUTTON'. |
| [Truncation/Overflow] | High | Purchase Payment table header and rightmost column | First column header 'PURCHASE ...' is truncated with an ellipsis, and the rightmost visible column header 'USED AMOUN' / '(IN' along with every row's currency value ('₹ 25,000.0', '₹ 0.0', '₹ 2,500.0') is clipped at the right edge of the table container. | Adjust column widths so 'PURCHASE ...' and 'USED AMOUNT (INR)' display completely, and provide an explicit horizontal scroll bar or responsive column prioritization. |
| [Visual/Media] | Medium | Purchase Payment data table right edge | The rightmost column header and numeric values are cut off mid-character at the table's right edge without a visible horizontal scroll indicator. | Show a visible horizontal scrollbar or resize columns to fit cleanly within the 1440px viewport. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy
- **Scope for UX Improvement:**
  - Fix column widths so 'PURCHASE ...' and 'USED AMOUNT (INR)' are not truncated/clipped at 1440px, and keep row actions visible without horizontal scrolling.
  - Enlarge the 50+ 32x32px row/pagination buttons to >=36x36px and replace generic 'BUTTON' accessible names with meaningful aria-labels.

### 25. screen-64 — Sales Order List (SalesModule) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesorder/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`60`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-64](audit/screenshots/screen-64-viewport.png) | Full-page: `audit/screenshots/screen-64-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns' button) and bottom pagination bar | smallTargets(<36px)=60 total; content-area targets below 36px include the 'Columns' toolbar button (30x30px) and pagination buttons (32x32px) which also lack accessible names (reported as 'BUTTON'). | Increase toolbar and pagination button touch targets to at least 36x36px and add descriptive aria-labels (e.g., 'Previous page', 'Page 1', 'Next page') to pagination buttons. |
| [Truncation/Overflow] | High | Sales Order data table ('COMPANY' and 'SALES PE...' columns) | In the 'COMPANY' column, values are visibly clipped mid-word ('Sakthi Super Mark' instead of 'Sakthi Super Market') with no ellipsis, and the 'SALES PE...' column header is truncated with an ellipsis despite the column having ample unused horizontal space. | Increase column widths or enable text wrapping/tooltips for 'COMPANY', and widen or rename 'SALES PERSON' so the header does not truncate. |
| [Spacing] | Medium | Sales Order data table ('COMPANY' / 'CUSTOMER' column boundary) | Insufficient horizontal padding between the 'COMPANY' and 'CUSTOMER' columns causes clipped text ('Sakthi Super Mark') to nearly touch the adjacent 'Sakthi Roopini K' value. | Add horizontal cell padding (e.g., 16px) between table columns so adjacent cell values remain visually separated. |

- **Clean Categories (None detected):** Alignment, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add explicit per-row View/Edit action icons or a clear hover state so users know how to open a Sales Order from the list.
  - Hide or collapse empty columns like 'SALES PE...' by default, or use that space to prevent 'COMPANY' from clipping.
  - Add status badges (e.g., Pending, Confirmed, Delivered) to the Sales Order list so users can scan order progress without opening each record.

### 26. screen-14 — Products List (Product Services) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `0.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`59`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-14](audit/screenshots/screen-14-viewport.png) | Full-page: `audit/screenshots/screen-14-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Top-right table toolbar ('Columns', 'CSV') and table row action buttons | smallTargets(<36px)=59 (56 in content area): the toolbar icon buttons 'Columns' (30x30px) and 'CSV' (30x30px), plus ~50 row-level action buttons (32x32px), are all below the 36px minimum target size; additionally, the row action buttons expose generic 'BUTTON' accessible names instead of descriptive labels. | Increase 'Columns', 'CSV', and row action button hit areas to at least 36x36px (ideally 40x40px) and add descriptive aria-label attributes (e.g., 'View Alternator', 'Edit Alternator') to each row button. |
| [Truncation/Overflow] | High | Products table — right edge (SUPPLIER column and off-screen Actions column) | Table content overflows horizontally and is clipped at the right edge of the table container: in row 56, SUPPLIER value 'Test Cust mxi5j1' is cut off at the right edge, and the row-level action column(s) containing ~50 'BUTTON' elements (32x32px) reported in the DOM are completely pushed off-screen with no visible horizontal scrollbar. | Enable a visible horizontal scrollbar (overflow-x: auto) on the table wrapper or tighten column widths/padding so SUPPLIER and the row Actions column fit within the 1440px viewport. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Keep the row Actions column visible within the 1440px desktop viewport so users do not have to scroll horizontally to view or edit a product.
  - Add visible button borders/backgrounds and tooltips to the 'Columns' and 'CSV' icon buttons so their affordance and purpose are immediately clear.
  - Provide inline filter controls for 'Type' and 'Status' next to 'Result Based On Type: All, Status: Active' so users can adjust active filters directly.

### 27. screen-76 — Sales Payment Return List (SalesModule) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-76](audit/screenshots/screen-76-viewport.png) | Full-page: `audit/screenshots/screen-76-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns'), row action button, and bottom-right pagination controls | 5 content-area interactive targets are below 36px (8 total minus 3 shared shell buttons): 'Columns' (30x30px), row action 'BUTTON' (32x32px, also missing an accessible label), 'Go to previous page' (26x26px), 'page 1' (26x26px), and 'Go to next page' (26x26px). | Increase all toolbar, row action, and pagination button sizes to at least 36x36px and provide descriptive aria-label attributes for row action buttons. |
| [Truncation/Overflow] | High | Data table header and rightmost column area | Table column header 'RETURN AMO...' is truncated with an ellipsis, and the rightmost 'VOUCHER T...' header along with its cell value ('Advance Re...') is both truncated and clipped at the right edge of the table container, pushing subsequent columns off-screen. | Adjust column widths and horizontal cell padding or add a visible horizontal scrollbar so all headers and cell values display without clipping at 1440px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Display a sticky right-hand Actions column or horizontal scroll indicator so users can easily access row actions when the table overflows.
  - Right-align the 'RETURN AMOUNT' column header to match its right-aligned currency value ('₹ 1000.00').
  - Format currency amounts with consistent thousand separators (e.g., '₹ 1,000.00') across list and view screens.

### 28. screen-61 — Sales Estimate Add (SalesModule) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/sales/salesestimate/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`13`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-61](audit/screenshots/screen-61-viewport.png) | Full-page: `audit/screenshots/screen-61-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Form links, date pickers, and line-item table action controls | smallTargets(<36px)=13 total; content-area interactive targets below 36px include 'Add New Lead' link (88x20px), two 'Choose date' calendar buttons (28x28px), table 'expand all' and 'expand row' buttons (20x20px), and row add/delete icon buttons (16x16px) which also lack accessible names (reported as 'BUTTON'). | Increase interactive hit areas to at least 36x36px (e.g., via padding) and add descriptive aria-labels (e.g., 'Add line item', 'Remove line item') to the 16x16px row action buttons. |
| [Spelling/Copy] | Medium | Summary card (center heading and bottom-right total) | Summary card displays empty parentheses in 'GRAND TOTAL():' and 'Grand Total():' because no currency symbol is populated. | Default the currency symbol (e.g., '₹') or omit the parentheses when no currency is selected so it reads 'GRAND TOTAL:'. |
| [Spelling/Copy] | Medium | Form fields and Customer Notes helper text | Checkbox label reads 'Is Flatted Discount' (non-standard phrasing), Payment Terms default reads 'Due On Receipt days', and Customer Notes helper text reads 'Will be displayed on the invoice' on a Sales Estimate form. | Update copy to 'Flat Discount', 'Due on Receipt', and 'Will be displayed on the estimate'. |
| [Spelling/Copy] | Low | Form header fields and line-item table header | Form field labels use inconsistent capitalization: 'DATE *' (all caps), 'Expiry date' (sentence case), and 'Bill To *' / 'Estimate Prefix' / 'Payment Terms' (Title Case). Line-item header 'DISC.AMOUNT' also lacks a space after the period. | Standardize all form labels to Title Case ('Date *', 'Expiry Date') and add a space in 'DISC. AMOUNT'. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Move 'Add New Lead' inline with the 'Bill To *' label or into the autocomplete dropdown footer to eliminate extra vertical gap under the first row.
  - Auto-populate currency formatting in 'GRAND TOTAL' based on the selected Cost Center or company default so empty '()' never appears.
  - Provide keyboard shortcuts or a clear inline button label for adding/removing line items instead of 16x16px floating icons.

### 29. screen-07 — Inventory Transit Add (Inventory) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventory/inventorytransit/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-07](audit/screenshots/screen-07-viewport.png) | Full-page: `audit/screenshots/screen-07-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Main card > Date picker button, item row delete icon, and RESET/SAVE buttons | Four content-area controls are smaller than 36px (out of 7 total smallTargets): 'Choose date, selected date is Dec 11, 2026' (34x34px), the red delete-row icon button (24x24px), 'RESET' (90x32px), and 'SAVE' (95x32px). Additionally, the 24x24px delete-row button has the generic accessible label 'BUTTON'. | Increase all four buttons to at least 36px height (and >=36x36px for icon buttons), and replace the generic 'BUTTON' label on the delete-row icon with a descriptive aria-label like 'Remove item row 1'. |
| [Spelling/Copy] | Low | Main card > Item table > UOM input placeholder & form buttons | The UOM row input placeholder reads 'Uom Details...' with inconsistent capitalization ('Uom') directly below the uppercase 'UOM' column header, and button casing mixes '+ Add More' (Title Case) with 'BACK', 'RESET', and 'SAVE' (all-caps). | Update the placeholder to 'UOM Details...' to match the 'UOM' column header and standardize button text casing. |
| [Visual/Media] | Low | Main card > Form inputs and item row inputs | Input placeholders ('Select Cost Center', 'Select Type', 'Comments', 'Product Name', 'Qty', 'Uom Details...') render in low-contrast light gray against white backgrounds. | Darken placeholder text color to meet WCAG AA contrast expectations for form hints. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Give the 24x24px delete-row ('×') button a descriptive aria-label ('Remove row 1') and increase its hit area to at least 36x36px.
  - Unify the item table design with screen-05 (consistent header casing, section title, and bordered vs borderless style) across Inventory Add forms.
  - Increase 'RESET', 'SAVE', and 'Choose date' button heights to >=36px to satisfy touch-target guidelines.

### 30. screen-10 — Stock Trace (Inventory) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/stocktrace/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`12`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-10](audit/screenshots/screen-10-viewport.png) | Full-page: `audit/screenshots/screen-10-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns') and bottom-right pagination controls | DOM metrics report smallTargets(<36px)=12; in the content area, the 'Columns' button is 30x30px and all pagination buttons ('Go to previous page', 'page 1', 'Go to page 2'–'5', etc.) are 26x26px, well below the 36px minimum touch target. | Increase pagination button dimensions from 26x26px to at least 36x36px and 'Columns' button from 30x30px to at least 36x36px. |
| [Spacing] | Low | Bottom of Stock Trace table above pagination bar | An empty shaded row/band appears at the bottom of the data table between the last row ('23 Front Brake Pad Set') and the pagination footer ('Rows per page 50'). | Remove the trailing empty spacer/footer row from the table body so the table terminates cleanly above the pagination bar. |
| [Spelling/Copy] | Low | Page subheader below 'Stock Trace' title | The green filter summary subtitle below the heading reads 'Result Based On  To Date: 11/12/2026' with a double space and missing 'From Date' value/separator, resulting in incomplete phrasing. | Render 'From Date' when present or format cleanly as 'Result Based On: Up to 11/12/2026' (or 'To Date: 11/12/2026'). |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add a date-range filter control directly in the toolbar so users can adjust the 'To Date: 11/12/2026' trace cutoff without leaving the page.
  - Display a 'Quantity Change' or 'Stock Balance' column in the trace list so users can see the impact of each trace entry at a glance.

### 31. screen-38 — Delivery Challan List (Product Services) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/deliverychallan/list/page/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`14`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-38](audit/screenshots/screen-38-viewport.png) | Full-page: `audit/screenshots/screen-38-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Content area > Toolbar 'Columns' button, table row '⋮' buttons, and pagination controls | DOM signals report smallTargets(<36px)=14, including 11 content-area controls: 'Columns' (30x30px) and 10+ controls with generic accessible label 'BUTTON' (32x32px) for row action ('⋮') and pagination buttons. | Increase 'Columns', row action, and pagination button hit areas to at least 36x36px and provide descriptive aria-labels (e.g., 'Actions for challan 8', 'Previous page', 'Next page') instead of generic 'BUTTON'. |
| [Alignment] | Low | Content area > Delivery Challan table > ACTION column | The 'ACTION' column header is right-aligned to the table edge while the three-dot ('⋮') action icons in each row are positioned slightly to the left, creating a misaligned header-to-cell relationship. | Center-align both the 'ACTION' header text and the '⋮' action button within the same column width. |
| [Spelling/Copy] | Low | Content area > Page subheader below 'Delivery Challan' | The filter summary text below the heading reads 'Result Based On  To Date: 11/12/2026' with an awkward double space and missing 'From Date' or separator after 'Result Based On'. | Format the filter indicator cleanly, e.g., 'Showing results up to: 11/12/2026' or 'Result Based On: To Date 11/12/2026'. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Replace generic 'BUTTON' aria-labels on table row action ('⋮') and pagination buttons with descriptive labels.
  - Increase 'Columns', row action, and pagination button sizes from 30-32px to at least 36x36px.
  - Align the 'ACTION' column header directly over the '⋮' icons and refine the 'Result Based On  To Date: 11/12/2026' copy.

### 32. screen-62 — Sales Estimate Edit (SalesModule) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`25`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-62](audit/screenshots/screen-62-viewport.png) | Full-page: `audit/screenshots/screen-62-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Date pickers and line-item table controls | smallTargets(<36px)=25 total; content-area interactive targets below 36px include three 'Choose date' calendar buttons (28x28px), 'expand all' and multiple 'expand row' buttons (20x20px), and 16x16px row add/delete icon buttons on each line item. | Expand clickable/tappable hit areas to at least 36x36px and ensure every icon-only row button has a descriptive aria-label. |
| [Spelling/Copy] | Medium | Summary card (bottom-right breakdown) | Summary card renders a stray period after the Rupee symbol on breakdown lines ('₹.36766.65', '₹.0.00', '₹.1838.33', '₹.37134.32', '₹.112874.00'), which is also inconsistent with 'Round off:' displaying '₹' without a period. | Remove the stray period after '₹' and format numbers consistently (e.g., '₹36,766.65' or '₹ 36,766.65'). |
| [Spelling/Copy] | Medium | Form fields and Customer Notes helper text | Checkbox label reads 'Is Flatted Discount', labels mix casing ('DATE *' vs 'Due Date *' vs 'Expiry date'), and Customer Notes helper text reads 'Will be displayed on the invoice' on an Estimate Edit screen. | Rename to 'Flat Discount', standardize label casing to 'Date *' and 'Expiry Date', and update helper text to 'Will be displayed on the estimate'. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add a label above the 'Is Flatted Discount' checkbox and discount input row so they align visually with 'Status' rather than floating mid-row.
  - Format large numbers in 'Insurance Charge', 'Packing Charge', and 'GRAND TOTAL(₹)' with thousands separators for faster scanning.

### 33. screen-36 — Delivery Challan Add (Product Services) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/deliverychallan/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-36](audit/screenshots/screen-36-viewport.png) | Full-page: `audit/screenshots/screen-36-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | 'Date *' picker button, '+ Add More' button, and bottom-right 'RESET' / 'SAVE' buttons | DOM signals report smallTargets(<36px)=7, including 4 content-area buttons below 36px height: 'Choose date, selected date is Dec 11, 2026' (34x34px), '+ Add More' (90x30px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase the height/size of the calendar trigger, '+ Add More', 'RESET', and 'SAVE' buttons to at least 36px. |
| [Alignment] | Low | 'Item Table' right edge (row 1 delete button) | In 'Item Table', the red circular delete ('x') icon button sits outside the right border of the bordered table with no corresponding column header (e.g., 'ACTION'). | Add an 'ACTION' column inside the 'Item Table' border to contain the row delete button cleanly within the table grid. |
| [Spacing] | Low | Upper form grid inside main card | The upper form section populates only the first 2 columns ('Date *', 'To Cost Center *', 'From Cost Center *', 'Comments'), leaving the rightmost third of the card empty above 'Item Table'. | Use a balanced 2-column layout for the upper form fields so they align with the full width of 'Item Table' below. |
| [Spelling/Copy] | Low | 'Item Table' row 1 inputs ('NAME' and 'UOM' columns) | In 'Item Table', the placeholder 'Uom Details...' uses mixed case ('Uom') inconsistent with the 'UOM' column header, and 'Product list...' uses lowercase 'list' inconsistent with 'Uom Details...' and 'Enter Comments'. | Standardize placeholders to 'Product List...' and 'UOM Details...'. |

- **Clean Categories (None detected):** Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Include the row delete ('x') button inside an 'ACTION' column within 'Item Table' and disable/hide it when only 1 row exists so users cannot accidentally delete the sole item row.
  - Align the upper form fields into a 2-column layout matching the width of 'Item Table', and enlarge '+ Add More', 'Choose date', 'RESET', and 'SAVE' to >=36px height.
  - Standardize table placeholders ('Product List...', 'UOM Details...') and indicate the expected date format (YYYY/MM/DD) in the 'Date *' label or helper text.

### 34. screen-21 — Bundle Configuration Add (Product Services) — **8.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-21](audit/screenshots/screen-21-viewport.png) | Full-page: `audit/screenshots/screen-21-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main content card > `+ Add More`, `RESET`, `SAVE`, and row remove icon button | `smallTargets(<36px)=6` total, including 3 content-area buttons below 36px height: `+ Add More` (90x30px), `RESET` (90x32px), and `SAVE` (95x32px). Additionally, the red `X` remove-row icon outside the table has a small hit area with no visible label. | Increase the height of `+ Add More`, `RESET`, `SAVE`, and the row remove icon button to at least 36px (ideally 40-44px) and ensure the remove button has an explicit `aria-label` (e.g., `Remove bundle item`). |
| [Alignment] | Medium | Main content card > `Bundle Items` table | In the `Bundle Items` card, the table's right border terminates after the `UOM` column, leaving the red `X` remove-row icon floating outside the table border and misaligned with the right-aligned `SAVE` button below. | Include an `ACTION` column header inside the `Bundle Items` table so the `X` remove button sits within the table border and the table's right edge aligns with the `RESET`/`SAVE` button row. |
| [Spacing] | Low | Main content card > `Bundle Items` table container | Horizontal inner spacing inside the `Bundle Items` card is asymmetric: ~24px padding on the left of the table versus ~70px of empty space between the table's right border and the card edge. | Expand the `Bundle Items` table width to 100% of the card's inner container so left and right card margins are symmetrical. |

- **Clean Categories (None detected):** Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add required field indicators (`*`) to `PRODUCT NAME`, `TARGET UNIT`, and `QTY` column headers so users know which fields are mandatory before clicking `SAVE`.
  - Clarify why `QTY` and `UOM` appear muted/disabled initially (e.g., auto-populated or enabled only after selecting a product) with helper text or an enabled state.
  - Disable the remove-row (`X`) button or hide it when only 1 row exists if at least one bundle item is required.

### 35. screen-47 — Purchase Payment Return List (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`12`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-47](audit/screenshots/screen-47-viewport.png) | Full-page: `audit/screenshots/screen-47-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns'), table rows, and pagination bar | Nine content-area controls are smaller than 36px (out of 12 total small targets), including 'Columns' (30x30px), five action buttons with generic 'BUTTON' accessible names (32x32px), and pagination 'Go to previous page' (26x26px). | Increase all table toolbar, row action, and pagination button sizes to at least 36x36px, and replace generic 'BUTTON' labels with descriptive aria-labels (e.g., 'View Purchase Payment Return'). |
| [Truncation/Overflow] | High | Data table header row, 'RETURN AMO...' and 'PAYMEN...' columns | Table column header 'RETURN AMO...' is truncated with an ellipsis, and the rightmost column header 'PAYMEN...' is clipped at the right edge of the table container with no visible horizontal scrollbar. | Adjust column widths, allow header wrapping, or provide a clearly visible horizontal scroll container so 'RETURN AMOUNT' and 'PAYMENT MODE' (plus any trailing columns) are not clipped. |
| [Truncation/Overflow] | Medium | Data table row 4, 'ACCOUNT' column | In row 4 under the 'ACCOUNT' column, the value 'Standard Chartered Ba' is clipped mid-word without an ellipsis and sits flush against 'Cash' in the adjacent column. | Widen the 'ACCOUNT' column or apply proper text-overflow ellipsis with a tooltip showing the full account name. |
| [Visual/Media] | Low | Data table right edge | The rightmost column ('PAYMEN...') is abruptly cut off at the right border of the table container, giving the appearance of a broken layout. | Ensure table columns fit within the 1440px viewport or add subtle horizontal scroll indicators/shadows at the table edge. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy
- **Scope for UX Improvement:**
  - Add a visible 'Actions' column within the viewport or make rows clearly clickable with hover states and descriptive aria-labels instead of clipping trailing columns.
  - Display a '-' placeholder in empty 'COMPANY' and 'PREFIX' cells so blank cells are clearly intentional.
  - Increase the 'Rows per page' selector and pagination controls to at least 36px height for comfortable clicking and touch interaction.

### 36. screen-41 — Purchase Invoice List (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchaseinvoice/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`14`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-41](audit/screenshots/screen-41-viewport.png) | Full-page: `audit/screenshots/screen-41-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns') and pagination/row action buttons | DOM signals report smallTargets(<36px)=14, including content-area controls 'Columns' (30x30px) and multiple 32x32px pagination/row action buttons labeled generically as 'BUTTON'. | Increase button hit targets to at least 36x36px (ideally 40x40px) and provide descriptive aria-label attributes instead of generic 'BUTTON' labels. |
| [Truncation/Overflow] | High | Purchase Invoice table header and rightmost column | Column header 'COMPANY NA...' is truncated with an ellipsis, and the rightmost visible column header '(Custor' / cell value 'USh' (row 123) is clipped at the right edge of the table container. | Adjust column widths, allow header text wrapping or concise labels, and enable an explicit horizontal scroll indicator or responsive column hiding. |
| [Visual/Media] | Medium | Purchase Invoice data table right edge | The rightmost column is visibly cut off mid-character ('(Custor', 'USh') without a visible horizontal scrollbar or fade cue indicating off-screen columns. | Add a visible horizontal scroll track or sticky right-side action/scroll indicator so clipped columns do not look broken. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy
- **Scope for UX Improvement:**
  - Auto-fit or prioritize key columns (ID, Company Name, Vendor Name, Total, Paid, Balance) so critical columns and row actions fit within 1440px without clipping.
  - Replace generic 'BUTTON' labels on 32x32px pagination and action controls with descriptive aria-labels and enlarge touch targets to >=36px.

### 37. screen-51 — Good Received Note List (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/goodsReceivedNote/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`10`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-51](audit/screenshots/screen-51-viewport.png) | Full-page: `audit/screenshots/screen-51-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Truncation/Overflow] | Critical | Data table > PRODUCTS column and right-edge row actions | The right edge of the data table clips content without a visible horizontal scrollbar: Row 1 under PRODUCTS is cut off as "AC Cabin Filter (AC-FLT-CAB-001", and the 3 row action "BUTTON" controls (32x32px each in DOM) are completely pushed off-screen to the right. | Enable a visible horizontal scroll container for the table or adjust column widths/wrapping (e.g., hide or merge the empty COMPANY NAME column) so PRODUCTS and the row action buttons remain visible within 1440px. |
| [Accessibility] | High | Table toolbar, row action buttons, and pagination bar | DOM signals report 10 small targets (<36px), 7 of which are in the content area: pagination controls "Go to previous page", "page 1", and "Go to next page" (26x26px each), "Columns" button (30x30px), and 3 unlabeled row action buttons reported as "BUTTON" (32x32px each, also clipped off-screen). | Increase pagination, column-chooser, and row-action button sizes to at least 36x36px and provide descriptive aria-labels (e.g., "View GRN 3", "Edit GRN 3", "Delete GRN 3") on all row action buttons. |
| [Spelling/Copy] | Medium | Data table > Column headers | The table column header reads "CUSTOMER NAME", which is inconsistent with the "Supplier" field label used on the Goods Received Note Add, Edit, and View screens. | Rename the column header from "CUSTOMER NAME" to "SUPPLIER NAME" (or "SUPPLIER") to match the form and detail views. |

- **Clean Categories (None detected):** Alignment, Spacing, Visual/Media
- **Scope for UX Improvement:**
  - Keep the row Actions column pinned/sticky to the right edge of the table so View/Edit/Delete controls are always accessible without horizontal scrolling.
  - Remove or collapse the empty "COMPANY NAME" column by default to free horizontal space for "PRODUCTS" and "ACTIONS".

### 38. screen-53 — Purchase Order List (PurchaseOrder) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchaseestimate/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`58`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-53](audit/screenshots/screen-53-viewport.png) | Full-page: `audit/screenshots/screen-53-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar and row/pagination buttons | DOM signals report smallTargets(<36px)=58 total (55 in the content area): the 'Columns' toolbar button is 30x30px, and ~54 row/pagination buttons are 32x32px with non-descriptive accessible label 'BUTTON'. | Increase toolbar and pagination/action button hit areas to at least 36x36px (ideally 44x44px) and replace generic 'BUTTON' labels with descriptive aria-labels (e.g., 'View row 173', 'Next page'). |
| [Truncation/Overflow] | High | Data table rightmost column (viewport) | In the 1440px viewport screenshot, the rightmost column header 'ADVANCE AMOUN (Customer Currenc' and its cell values ('₹ 0.0') are clipped at the right edge of the table container without a visible horizontal scrollbar. | Make the table horizontally scrollable with a visible scrollbar or adjust column widths/padding so all columns fit cleanly within the content container. |
| [Truncation/Overflow] | Medium | Data table header row | Column header 'COMPANY NAME' is truncated with an ellipsis as 'COMPANY NA...' in both the viewport and full-page screenshots. | Increase the minimum width of the Company Name column or allow header text wrapping so 'COMPANY NAME' is fully readable. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add visible row-level quick actions (View, Edit, Print) or a clear hover/click affordance so users know how to open a Purchase Order from the list.
  - Provide a visible horizontal scroll indicator or responsive column priority so 'ADVANCE AMOUNT (Customer Currency)' is never clipped at 1440px with the sidebar expanded.

### 39. screen-60 — Sales Estimate List (SalesModule) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`58`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-60](audit/screenshots/screen-60-viewport.png) | Full-page: `audit/screenshots/screen-60-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Top-right table toolbar ('Columns') and table rows/pagination controls | DOM reports smallTargets(<36px)=58, including the 'Columns' toolbar button (30x30px) and dozens of unlabeled 32x32px 'BUTTON' controls lacking accessible names. | Add descriptive aria-labels to all 32x32px icon buttons and 'Columns' button, and increase touch targets to at least 36x36px. |
| [Truncation/Overflow] | High | Sales Estimate data table — header and right edge | Column header 'ESTIMATE DA...' is truncated with an ellipsis, and the rightmost column 'CREA...' (with cell values 'Lbscs...') is clipped at the right edge of the table container without a visible horizontal scroll affordance. | Enable horizontal table scrolling with a visible scrollbar or adjust column widths so 'ESTIMATE DATE' and 'CREATED BY' render without clipping. |
| [Visual/Media] | Medium | Sales Estimate data table — right edge | Right-edge table clipping cuts off the 'CREA...' column header and 'Lbscs...' cell text mid-word. | Add horizontal overflow scrolling or responsive column sizing so table content is not visually cut off at the card boundary. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy
- **Scope for UX Improvement:**
  - Add horizontal scrolling with a visible scrollbar or sticky right-side columns so 'ESTIMATE DATE' and 'CREATED BY' are never truncated or clipped.
  - Provide descriptive aria-labels for all 32x32px 'BUTTON' controls and the 'Columns' button, and increase their hit areas to at least 36x36px.
  - Compact or wrap 'TOTAL AMOUNT (Customer Currency)' cleanly without forcing adjacent headers like 'ESTIMATE DATE' to truncate.

### 40. screen-09 — Exceed Min Stock Product (Inventory) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/minstock/list/page/1
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`4`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-09](audit/screenshots/screen-09-viewport.png) | Full-page: `audit/screenshots/screen-09-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Truncation/Overflow] | High | Main table header and rightmost column (MINIMUM QUANTITY) | In the 1440px viewport (screen-09-viewport.png), the rightmost table column header 'MINIMUM QUANTITY' is clipped to 'MINIMU' and all column values (e.g., 250, 100, 10) are cut off outside the table container without a visible horizontal scroll indicator. | Reduce column widths/padding or enable responsive horizontal scrolling with a visible scrollbar and sticky column/scroll cue so 'MINIMUM QUANTITY' fits within 1440px. |
| [Accessibility] | Medium | Table toolbar next to Search and PRINT button | DOM metrics report smallTargets(<36px)=4; in the content area, the 'Columns' icon button in the table toolbar measures 30x30px (<36px minimum target size). | Increase the 'Columns' icon button hit area/dimensions to at least 36x36px (ideally 40x40px). |
| [Alignment] | Medium | Exceed Min Stock Product data table | Because the table exceeds the 1440px content container width in the viewport screenshot, the 5th column ('MINIMUM QUANTITY') is misaligned/clipped off the right edge of the card. | Adjust flex/grid column sizing for 'PRODUCT NAME' and 'SKU' so all 5 columns fit cleanly inside the 1200px+ main content area. |

- **Clean Categories (None detected):** Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add pagination controls (matching Stock Trace) or a sticky table header so users can navigate long minimum-stock lists without losing column context.
  - Include a 'Current Stock' vs 'Minimum Quantity' comparison column or highlight rows below threshold to make the Exceed Min Stock report immediately actionable.

### 41. screen-49 — Good Received Note Add (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-49](audit/screenshots/screen-49-viewport.png) | Full-page: `audit/screenshots/screen-49-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Content area form buttons, date picker button, and line-item delete button | DOM signals report 8 small targets (<36px), 5 of which are in the content area: the row delete button labeled "BUTTON" (16x16px, severely undersized and missing a descriptive aria-label), "RESET" (90x32px), "SAVE" (95x32px), "Add More" (117x35px), and "Choose date, selected date is Dec 11, 2026" (34x34px). | Increase all interactive button heights/hit areas to at least 36x36px (ideally 40-44px) and add a descriptive aria-label (e.g., "Remove product row 1") to the delete icon button. |
| [Spelling/Copy] | Low | Form > Attachments field helper text | File size limit helper text under Attachments reads "2 Mb Max", using "Mb" (megabits) instead of "MB" (megabytes). | Update the helper copy to "2 MB Max". |
| [Truncation/Overflow] | Low | Line-items table > Row 1 > UOM input placeholder | In the line-items table (row 1), the UOM input placeholder is truncated with an ellipsis as "UOM Det..." before the search icon. | Widen the UOM column or shorten the placeholder to "UOM..." or "Select UOM" so it is not truncated. |

- **Clean Categories (None detected):** Alignment, Spacing, Visual/Media
- **Scope for UX Improvement:**
  - Add an inline helper or tooltip explaining how "Pack Size" and "Delivered Quantity" relate (e.g., total units = pack size × quantity) to reduce data-entry errors.
  - Expand the top form grid or align its right edge with the line-items table width to eliminate the unused whitespace on the right side of the card.
  - Provide keyboard-accessible clear/reset confirmation so users do not accidentally wipe entered line items when clicking RESET.

### 42. screen-26 — HSN Code List (Product Services) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/hsncode/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`14`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-26](audit/screenshots/screen-26-viewport.png) | Full-page: `audit/screenshots/screen-26-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns' button) and bottom pagination/table controls ('BUTTON' 32x32px) | DOM signals report smallTargets(<36px)=14; excluding the 3 shared navbar buttons, 11 content-area controls are under 36px, including the 'Columns' icon button (30x30px) and multiple 32x32px buttons that also expose a generic 'BUTTON' accessible label in the DOM sample. | Increase the 'Columns' button and pagination/table icon buttons to at least 36x36px, and provide descriptive aria-label attributes (e.g., 'Columns', 'Previous page', 'Next page') instead of generic 'BUTTON' labels. |
| [Spelling/Copy] | Low | Content area top-left page header ('HsnCode') | The page heading reads 'HsnCode' in PascalCase without a space, which is inconsistent with 'HSN Code: Edit' (screen-25) and spaced headings like 'Tax Group Add' / 'Tax Group Edit'. | Update the page heading from 'HsnCode' to 'HSN Code' (or 'HSN Codes'). |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Rename the page heading from 'HsnCode' to 'HSN Code' for consistent spacing and acronym capitalization.
  - Increase the 'Columns' (30x30px) and pagination (32x32px) button sizes to >= 36x36px and add descriptive aria-labels to replace generic 'BUTTON' labels.
  - Add an explicit 'Actions' column (e.g., Edit/Delete buttons) or visual row-click affordance so users can easily discover how to edit or manage HSN records.

### 43. screen-50 — Good Received Note Edit (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/edit/3
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-50](audit/screenshots/screen-50-viewport.png) | Full-page: `audit/screenshots/screen-50-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Content area form buttons, date picker button, attachment chip, and line-item delete button | DOM signals report 8 small targets (<36px), 5 of which are in the content area: the row delete button labeled "BUTTON" (16x16px, missing a descriptive aria-label), attachment chip "Untitled design (6).png" (157x24px), "RESET" (90x32px), "SAVE" (95x32px), and "Choose date, selected date is Nov 4, 2026" (34x34px). | Increase interactive button and chip heights/hit areas to at least 36x36px and add a descriptive aria-label (e.g., "Remove product row 1") to the delete icon button. |
| [Spelling/Copy] | Low | Form > Attachments field helper text | File size limit helper text under Attachments reads "2 Mb Max", using "Mb" (megabits) instead of "MB" (megabytes). | Update the helper copy to "2 MB Max". |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Include the "+ Add More" button on the Edit screen (consistent with the Add screen) if users are permitted to append additional line items when editing a GRN.
  - Make the uploaded attachment chip clickable to preview or download the file in addition to its remove icon.

### 44. screen-77 — Sales Payment Return Add (SalesModule) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-77](audit/screenshots/screen-77-viewport.png) | Full-page: `audit/screenshots/screen-77-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Refund Date * calendar button and bottom-right form action buttons | smallTargets(<36px)=6 total; 3 content-area controls are below 36px: 'Choose date' (34x34px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button heights/sizes for 'Choose date', 'RESET', and 'SAVE' to at least 36px–40px. |
| [Spelling/Copy] | Low | Advance * dropdown in form card | Advance * dropdown placeholder reads 'Select Advance / CreditNote' with 'CreditNote' missing a space. | Update the placeholder string to 'Select Advance / Credit Note'. |
| [Spelling/Copy] | Low | Accounts * dropdown and Description textarea in form card | Field label 'Description' does not match its textarea placeholder 'Comments', and 'Accounts *' uses plural wording ('Accounts' / 'Select Accounts') for a single-select dropdown. | Use singular 'Account' / 'Select Account' and align the Description placeholder (e.g., 'Enter description'). |
| [Visual/Media] | Low | Accounts * dropdown in form card | In the Accounts * dropdown, 'Select Accounts' renders in dark text with a faint caret icon, whereas Advance * ('Select Advance / CreditNote') and Payment Mode * ('Select Payment Mode') render placeholder text in light grey with a dark caret icon. | Apply consistent placeholder text color and dropdown caret contrast across all select fields. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Increase the height of the 'Choose date' icon button (34x34px) and 'RESET' / 'SAVE' buttons (32px height) to at least 36px–40px for better touch-target accessibility.
  - Standardize placeholder text color and caret contrast in the 'Accounts *' dropdown to match 'Advance *' and 'Payment Mode *'.
  - Align field labels and placeholders ('Credit Note' instead of 'CreditNote', 'Account' instead of 'Accounts', and 'Enter description' instead of 'Comments').

### 45. screen-03 — Stock Adjustment Add (Inventory) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventory/stockadjustment/1/add
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-03](audit/screenshots/screen-03-viewport.png) | Full-page: `audit/screenshots/screen-03-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | 'Date' picker button ('Choose date') and form action buttons ('+ Add More', 'RESET', 'SAVE') | DOM signals report smallTargets(<36px)=7 total, including 4 content-area form controls below 36px height: 'Choose date' (34x34px), '+ Add More' (90x30px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button and icon-button heights to at least 36px (e.g., 36px–40px) to meet minimum touch/click target guidelines. |
| [Alignment] | Medium | Form card, 'Item Table' right edge and row-remove icon | The 'Item Table' bordered container stops ~45px short of the card's inner right edge (where the 'RESET' and 'SAVE' buttons align), leaving the row-delete red 'X' icon floating outside the table border. | Extend the 'Item Table' container to span the full card width and place the row-remove icon inside a dedicated rightmost action column. |
| [Spelling/Copy] | Low | 'Item Table', 'SKU' input field placeholder | Inconsistent placeholder casing in 'Item Table': the SKU input placeholder reads 'Sku' (mixed case) while its column header is 'SKU' and the adjacent dropdown placeholder is 'UOM'. | Update the placeholder text from 'Sku' to 'SKU' (and consider 'QTY' or consistent Title Case across all column placeholders). |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Mark required fields (such as 'Date', 'PRODUCT NAME', and 'QTY') with an asterisk (*) and clear validation states before submission.
  - Rename the heading 'Stock Adjustment Add' to 'Add Stock Adjustment' and set a matching page title ('Add Stock Adjustment | LBSCS' instead of 'LBSCS').
  - Darken input placeholder text ('YYYY/MM/DD', 'Product Name', 'Sku', 'Qty') to improve readability against white and light-gray backgrounds.

### 46. screen-15 — Services Add (Product Services) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/service/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-15](audit/screenshots/screen-15-viewport.png) | Full-page: `audit/screenshots/screen-15-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Service Add form footer action buttons ('RESET', 'SAVE') | smallTargets(<36px)=5 (2 in content area): 'RESET' (90x32px) and 'SAVE' (95x32px) buttons are 32px tall, below the 36px minimum target height. | Increase the height of 'RESET' and 'SAVE' buttons to at least 36px–40px. |
| [Spacing] | Medium | Service Add form card body | The two-column form grid (Name, SKU, Hsn/Legal Code, UOM, Sales Price, Purchase Price, and Description) only spans ~65% of the card width, leaving a large unused empty area on the right side while 'RESET' and 'SAVE' sit at the far bottom-right corner. | Expand the form grid columns to fill the full card width, or constrain the card max-width to match the form container. |
| [Spelling/Copy] | Low | Service Add form card — row 2 left column label | Label 'Hsn/Legal Code *' uses inconsistent title-case 'Hsn' while adjacent acronym labels ('SKU *', 'UOM') and its own placeholder ('Enter HSN Code') use uppercase 'HSN'. | Update the field label to 'HSN/Legal Code *'. |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Expand the form inputs to fill the full card width (or use a narrower centered card) to eliminate the large empty right-hand gap.
  - Standardize placeholder phrasing by changing 'Enter the SKU' to 'Enter SKU' to match 'Enter Name' and 'Enter HSN Code'.
  - Add a currency prefix or helper text on 'Sales Price *' and 'Purchase Price *' to clarify expected currency and decimal format.

### 47. screen-22 — Bundle Configuration Edit (Product Services) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/bundleconfig/1/edit/7
- **Score Breakdown:** Alignment `1.5/2` | Spacing `1.5/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-22](audit/screenshots/screen-22-viewport.png) | Full-page: `audit/screenshots/screen-22-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main content card > `RESET` and `SAVE` buttons | `smallTargets(<36px)=5` total, including 2 content-area buttons below 36px height: `RESET` (90x32px) and `SAVE` (95x32px). | Increase the height of `RESET` and `SAVE` buttons to at least 36px (recommended 40-44px). |
| [Alignment] | Medium | Main content card > `Bundle Items` table | In the `Bundle Items` card, the table's right border ends ~70px before the card's right inner edge, leaving an empty gap on the right and misaligning the table with the right-aligned `SAVE` button below. | Set the `Bundle Items` table width to 100% of the card's inner container so its right edge aligns flush with the `SAVE` button. |
| [Spacing] | Low | Main content card > `Bundle Items` table container | Horizontal padding inside the form card is uneven (~24px on the left of the `Bundle Items` table vs ~70px on the right) because space is left vacant where the Add screen's `X` icon sits. | Remove the reserved right-side column gap in Edit mode and allow the table columns to distribute across the full card width. |

- **Clean Categories (None detected):** Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Keep `RESET` disabled until the user modifies a field, or rename it to `CANCEL` if it navigates back, to prevent accidental loss of edits.
  - Add a brief read-only hint or tooltip on the disabled `UOM` dropdown (`PCS`) explaining that UOM is inherited from the selected product.
  - Include the bundle item ID or product name in a breadcrumb or subtitle so users editing `/edit/7` have immediate context.

### 48. screen-33 — Category Add (Product Services) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-33](audit/screenshots/screen-33-viewport.png) | Full-page: `audit/screenshots/screen-33-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Bottom-right of main form card ('RESET' and 'SAVE' buttons) | DOM signals report smallTargets(<36px)=5, including two content-area action buttons below 36px height: 'RESET' (90x32px) and 'SAVE' (95x32px). | Increase the minimum height of 'RESET' and 'SAVE' buttons to at least 36px–40px to meet touch-target guidelines. |
| [Spacing] | Low | Main form card (right third of card) | The form card uses a 3-column grid where only the first two columns ('Name *' + checkboxes in column 1, 'Description' in column 2) are populated, leaving roughly one-third of the card width on the right completely empty. | Switch the form card to a 2-column grid (e.g., 50%/50%) or expand the 'Description' textarea to span the remaining width so whitespace is balanced. |
| [Spelling/Copy] | Low | Main form card, checkbox below 'Name *' | Checkbox label reads 'Is Ecom' using an informal abbreviation instead of full terminology. | Rename 'Is Ecom' to 'Is E-Commerce' (or 'Show on E-Commerce') for clarity. |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add the 'Upload Image' control to Category Add so users can upload a category image at creation time instead of having to save and re-open Category Edit.
  - Use a balanced 2-column layout for the form fields so the right side of the card does not appear empty.
  - Replace 'Is Ecom' with 'Is E-Commerce' and add a brief helper tooltip explaining the difference between 'Is Online' and 'Is E-Commerce'.

### 49. screen-34 — Category Edit (Product Services) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/category/1/edit/16
- **Score Breakdown:** Alignment `2.0/2` | Spacing `1.5/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-34](audit/screenshots/screen-34-viewport.png) | Full-page: `audit/screenshots/screen-34-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Bottom-right of main form card ('RESET' and 'SAVE' buttons) | DOM signals report smallTargets(<36px)=5, including two content-area buttons below 36px height: 'RESET' (90x32px) and 'SAVE' (95x32px). | Increase the height of 'RESET' and 'SAVE' buttons to at least 36px–40px. |
| [Spacing] | Low | Main form card (right third of card) | The form card uses a 3-column grid with only the first two columns populated ('Name *', checkboxes, 'Upload Image' in column 1; 'Description' in column 2), leaving the rightmost third of the card empty. | Reflow the form into a balanced 2-column layout or span 'Description' across columns 2 and 3. |
| [Spelling/Copy] | Low | Main form card ('Upload Image' helper text and 'Is Ecom' checkbox) | Helper text under 'Add a new file' reads '2 Mb Max' using lowercase 'b' (megabits) instead of 'MB' (megabytes), and the checkbox label uses the abbreviation 'Is Ecom'. | Update '2 Mb Max' to '2 MB Max' and 'Is Ecom' to 'Is E-Commerce'. |

- **Clean Categories (None detected):** Alignment, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Display a thumbnail preview and remove/replace action when an existing category image is present, alongside accepted file formats (e.g., PNG, JPG) next to '2 MB Max'.
  - Balance the 2-column form layout so the right third of the card is utilized.
  - Ensure 'RESET' and 'SAVE' buttons meet at least 36px–40px height and consider a confirmation prompt if 'RESET' discards unsaved edits.

### 50. screen-46 — Purchase Payment Return Add (Purchase) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchasepaymentreturn/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-46](audit/screenshots/screen-46-viewport.png) | Full-page: `audit/screenshots/screen-46-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main form card, Refund Date picker button and bottom-right action buttons | Three content-area interactive buttons have touch/click targets smaller than 36px in height: 'Choose date' (34x34px), 'RESET' (90x32px), and 'SAVE' (95x32px) (3 of 6 total small targets on the page). | Increase the height of 'Choose date', 'RESET', and 'SAVE' buttons to at least 36px (ideally 36–40px). |
| [Spelling/Copy] | Low | Main form card, 'Advance *' dropdown placeholder | The placeholder inside the 'Advance *' select field reads 'Select Advance / DebitNote' without a space between 'Debit' and 'Note'. | Update the placeholder text to 'Select Advance / Debit Note'. |
| [Visual/Media] | Low | Main form card, 'Accounts *' dropdown vs. 'Advance *' and 'Payment Mode *' dropdowns | The 'Accounts *' dropdown displays dark text ('Select Accounts') with a faint dropdown arrow, whereas 'Advance *' ('Select Advance / DebitNote') and 'Payment Mode *' ('Select Payment Mode') display grey placeholder text with dark arrows, creating an inconsistent disabled/placeholder visual state. | Standardize placeholder text color, background fill, and arrow icon opacity across all disabled and enabled select controls. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow
- **Scope for UX Improvement:**
  - Expand the 2-column form grid to utilize the full card width or constrain the card max-width so the right ~40% of the card is not left as empty whitespace above 'RESET' and 'SAVE'.
  - Add inline helper text or disabled-state styling explanation for 'Balance Amount *' and 'Amount *' when no Advance / Debit Note is selected.
  - Include a brief confirmation prompt or keyboard shortcut hint on 'RESET' to prevent accidental form clearing.

### 51. screen-57 — Customer Add (SalesModule) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customer/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-57](audit/screenshots/screen-57-viewport.png) | Full-page: `audit/screenshots/screen-57-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Basic Details DOB picker and form footer actions | DOM reports smallTargets(<36px)=6, including 3 content-area buttons below 36px: 'Choose date' (34x34px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button heights/hit areas for 'Choose date', 'RESET', and 'SAVE' to at least 36px. |
| [Spelling/Copy] | Medium | Basic Details tab — bottom-right checkbox | Checkbox label in Basic Details tab is misspelled as 'Tax Excemption'. | Change 'Tax Excemption' to 'Tax Exemption'. |
| [Spelling/Copy] | Low | Customer Add form fields and Basic Details tab | Acronym casing 'Fssai No' / 'Enter Fssai No', ambiguous helper text '*Customer name should be 3 letters' below 'Name *', and inconsistent placeholders ('Email' lacks 'Enter ' prefix, 'Enter the Mobile No' vs 'Phone *' label). | Update label/placeholder to 'FSSAI No' / 'Enter FSSAI No', clarify helper text to 'Minimum 3 characters required', and standardize placeholders ('Enter Email', 'Enter Phone Number'). |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Fix the 'Tax Excemption' typo to 'Tax Exemption' and consider making Taxable / Tax Exemption a mutually exclusive radio group.
  - Clarify the Name validation hint to 'Minimum 3 characters required' and standardize placeholders across all top form fields.
  - Increase touch target height to at least 36px for 'Choose date', 'RESET', and 'SAVE'.

### 52. screen-58 — Customer Edit (SalesModule) — **8.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-58](audit/screenshots/screen-58-viewport.png) | Full-page: `audit/screenshots/screen-58-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Basic Details DOB picker and form footer actions | DOM reports smallTargets(<36px)=6, including 3 content-area buttons below 36px: 'Choose date' (34x34px), 'RESET' (90x32px), and 'SAVE' (95x32px). | Increase button heights/hit areas for 'Choose date', 'RESET', and 'SAVE' to at least 36px. |
| [Spelling/Copy] | Medium | Basic Details tab — bottom-right checkbox | Checkbox label in Basic Details tab is misspelled as 'Tax Excemption'. | Change 'Tax Excemption' to 'Tax Exemption'. |
| [Spelling/Copy] | Low | Customer Edit form fields and Basic Details tab | Acronym casing 'Fssai No' / 'Enter Fssai No', ambiguous helper text '*Customer name should be 3 letters' below 'Name *', and 'Email' placeholder lacks 'Enter ' prefix. | Update to 'FSSAI No' / 'Enter FSSAI No', clarify Name hint to 'Minimum 3 characters required', and use 'Enter Email' placeholder. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Correct 'Tax Excemption' to 'Tax Exemption' and standardize 'Fssai No' to 'FSSAI No'.
  - Visually differentiate read-only/auto-generated fields ('Customer Code', 'Customer No') from editable inputs.
  - Increase 'Choose date', 'RESET', and 'SAVE' button heights to at least 36px for touch accessibility.

### 53. screen-18 — UOM List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/uom/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`29`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-18](audit/screenshots/screen-18-viewport.png) | Full-page: `audit/screenshots/screen-18-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar ('Columns'), ACTION column row kebab buttons, and pagination controls | DOM reports smallTargets(<36px)=29. Content-area small targets include the 'Columns' toolbar button (30x30), the 32x32 three-dot kebab ACTION buttons on every table row, and pagination buttons. Additionally, the row ACTION kebab buttons have the generic accessible label 'BUTTON'. | Increase row ACTION buttons, 'Columns' button, and pagination buttons to at least 36x36px, and give each row kebab button a contextual aria-label (e.g., 'Actions for Box_2917'). |
| [Truncation/Overflow] | Medium | Units of Measurement data table (NOTES column, row 17 'Note_3718') | In row 17 ('Note_3718'), the long unbroken string in the NOTES column ("<b>&'\" NNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNNN") is hard-clipped mid-character at the right edge of the column without ellipsis ('...'). | Apply 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' (or word-wrap/break-word) on NOTES cells and expose the full note on hover or row detail. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Enable text-overflow: ellipsis with a hover tooltip (or clean word wrapping) on the NOTES column to prevent mid-character clipping on long strings.
  - Add contextual aria-labels (e.g., 'Actions for <UOM Name>') to the 3-dot kebab buttons and enlarge their hit area to at least 36x36px.
  - Add an Export button to the UOM toolbar for parity with the Services list screen (screen-17).

### 54. screen-79 — Customer Sales Invoice Return List (SalesModule) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`9`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-79](audit/screenshots/screen-79-viewport.png) | Full-page: `audit/screenshots/screen-79-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | ACTION column in data table | Two row-level kebab menu buttons in the ACTION column have the generic accessible name 'BUTTON' instead of a descriptive label. | Provide descriptive aria-label attributes such as 'Actions for invoice return 2' and 'Actions for invoice return 1'. |
| [Accessibility] | Medium | Top-right table toolbar, ACTION column, and bottom pagination bar | smallTargets(<36px)=9 total; 6 content-area controls are below 36px: 'Columns' (30x30px), two row 'BUTTON' action menus (32x32px each), 'Go to previous page' (26x26px), 'page 1' (26x26px), and 'Go to next page' (26x26px). | Increase all toolbar, row-action, and pagination button dimensions to at least 36x36px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add descriptive aria-label attributes to the ACTION column kebab buttons instead of generic 'BUTTON'.
  - Increase touch-target sizes for the 'Columns' button (30x30px), row action buttons (32x32px), and pagination controls (26x26px) to at least 36x36px.
  - Show a consistent empty-cell placeholder (such as '-' or '—') when COMPANY NAME is blank (e.g., row ID 1).

### 55. screen-23 — Bundle Configuration List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/bundleconfig/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`14`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-23](audit/screenshots/screen-23-viewport.png) | Full-page: `audit/screenshots/screen-23-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Table toolbar (`Columns`), `ACTION` column buttons, and pagination bar | `smallTargets(<36px)=14` total, including 11 content-area controls below 36px: `Columns` toolbar button (30x30px), 7 row action menu buttons (32x32px each), and pagination controls (`<`, `1`, `>`). Furthermore, the 7 row action buttons expose a generic `"BUTTON"` accessible label in the DOM instead of a descriptive row-specific label. | Increase `Columns`, row action buttons, and pagination button dimensions to at least 36x36px, and add descriptive `aria-label` attributes to each row action button (e.g., `Actions for bundle item 7`). |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add column sorting indicators on `ID`, `PRODUCT NAME`, `TARGET UNIT`, and `QTY` so users can sort bundle configurations directly in the table.
  - Display total record count in the pagination footer (e.g., `1–7 of 7`) next to `Rows per page` for clearer dataset context.
  - Provide an inline quick-filter or dropdown for `TARGET UNIT` / `UOM` alongside the global `Search` input.

### 56. screen-35 — Category List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/category/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`28`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-35](audit/screenshots/screen-35-viewport.png) | Full-page: `audit/screenshots/screen-35-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | High | Top-right toolbar ('Columns' button) and 'ACTION' column across all table rows | DOM signals report smallTargets(<36px)=28. In the content area, the 'Columns' toolbar button is 30x30px and all row-level 3-dot action buttons are 32x32px. Additionally, the DOM sample shows every row action button has the generic accessible label 'BUTTON' instead of a descriptive label. | Increase the 'Columns' and row action buttons to at least 36x36px, and give each row action button a descriptive aria-label such as 'Actions for <Category Name>'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Replace the generic 'BUTTON' aria-label on the 3-dot row action triggers with contextual labels (e.g., 'Actions for Vehicle Spare 2463') and enlarge their hit area to 36x36px+.
  - Add a visible tooltip or label to the 'Columns' icon button so first-time users immediately understand its function.
  - Provide a subtle empty-state placeholder (e.g., '—') in empty 'DESCRIPTION' cells to improve scannability across rows.

### 57. screen-55 — Purchase Order View (PurchaseOrder) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/purchaseestimate/1/view/4
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-55](audit/screenshots/screen-55-viewport.png) | Full-page: `audit/screenshots/screen-55-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Spelling/Copy] | Medium | Document card footer ('Declaration:') | The Declaration footer reads 'We declare that this estimate shows the actual price of the goods described...' on a Purchase Order view page, referencing 'this estimate' instead of 'this purchase order'. | Update the declaration text to 'We declare that this purchase order shows the actual price of the goods described and that all the particulars are true and correct'. |
| [Spelling/Copy] | Low | Line-items summary rows (Sub Total, Discount, Tax, Round off, GRAND TOTAL) | Summary currency amounts render with an extraneous period after the Rupee symbol: '₹.75,714.30', '₹.0.00', '₹.3,785.72', and '₹.79,500.00'. | Remove the period after '₹' so amounts format as '₹75,714.30' or '₹ 75,714.30'. |
| [Visual/Media] | Low | Document metadata box above 'Bill From' | The two-column metadata table above 'Bill From' has a completely blank left cell with no label or content, leaving an awkward empty bordered box next to Order Number / Order Date / Payment Due. | Either populate the left cell with relevant PO metadata (e.g., Payment Terms, Reference/Prefix) or collapse it to a single right-aligned metadata block without an empty left box. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Accessibility
- **Scope for UX Improvement:**
  - Replace the empty left cell in the Order Number/Date metadata box with useful Purchase Order details (such as Payment Terms or PO Reference) or remove the empty box.
  - Add a signature line above 'For Manager' in the document footer so the print/view layout looks complete for formal POs.

### 58. screen-17 — Services List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/service/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`12`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-17](audit/screenshots/screen-17-viewport.png) | Full-page: `audit/screenshots/screen-17-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Table toolbar ('Columns', 'Export'), table rows (4 'BUTTON' elements), and pagination bar ('Go to previous page') | DOM reports smallTargets(<36px)=12. Content-area controls below 36px include 'Columns' (30x30), 'Export' (30x30), 'Go to previous page' (26x26), and 4 'BUTTON' elements (32x32) that also lack descriptive accessible labels (reported as generic 'BUTTON'). | Increase interactive target sizes to at least 36x36px (ideally 40-44px) for toolbar icon buttons, pagination controls, and table buttons, and add descriptive aria-label attributes to all icon-only buttons. |
| [Truncation/Overflow] | Medium | Services data table (NAME and SKU columns, rows 59, 58, 57) | In the Services table, long values in the NAME column (rows 59, 58, 57, e.g. 'QA Annual Maintenance 1796968312103') and SKU column (rows 59, 58, 57, e.g. 'QA-SRV-17969699', 'QA-SRV-17969683', 'QA-SRV-17969674') are hard-clipped mid-character without ellipsis ('...') and touch the adjacent column edge ('SKU' and 'HSN/LEGAL CODE'). | Apply 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;' with right cell padding (e.g., 12-16px) on table cells, and provide full text via tooltip on hover. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add text-overflow: ellipsis with hover tooltips and minimum 16px right padding to NAME and SKU columns so long strings never collide with adjacent columns.
  - Add visible or accessible row action controls (with descriptive aria-labels) so users can edit/view/delete services directly from the list.
  - Increase the Columns (30x30), Export (30x30), and pagination buttons (26x26) to at least 36x36px and add visible tooltips on hover.

### 59. screen-24 — HSN Code Add (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-24](audit/screenshots/screen-24-viewport.png) | Full-page: `audit/screenshots/screen-24-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main content card > `RESET` and `SAVE` buttons | `smallTargets(<36px)=5` total, including 2 content-area buttons below 36px height: `RESET` (90x32px) and `SAVE` (95x32px). | Increase the height of `RESET` and `SAVE` buttons to at least 36px (recommended 40-44px). |
| [Spelling/Copy] | Low | Main content card > `HSN Code:` form label | Form field labels use inconsistent punctuation: `HSN Code: *` includes a trailing colon, whereas `Type *` and `Description *` on the same form do not. | Remove the trailing colon from `HSN Code: *` so all labels follow a uniform `Label *` format (`HSN Code *`, `Type *`, `Description *`). |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Span `Description *` across two columns (matching the combined width of `HSN Code *` and `Type *`) or use a tighter 2-column card width to eliminate the large empty right-hand whitespace.
  - Add format guidance or helper text under `HSN Code *` (e.g., expected 4-, 6-, or 8-digit numeric format) to reduce validation errors.
  - Standardize the page title `HSN Code: Add` to `HSN Code Add` (or vice versa across the app) to match `Bundle Configuration Add`.

### 60. screen-25 — HSN Code Edit (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/hsncode/1/edit/4
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-25](audit/screenshots/screen-25-viewport.png) | Full-page: `audit/screenshots/screen-25-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Main form card footer — 'RESET' and 'SAVE' buttons | DOM signals report smallTargets(<36px)=5; excluding the 3 shared navbar buttons, 2 content-area buttons have height below 36px: 'RESET' (90x32px) and 'SAVE' (95x32px). | Increase the height of the 'RESET' and 'SAVE' buttons from 32px to at least 36px (e.g., 36px–40px) to meet minimum touch-target guidelines. |
| [Spelling/Copy] | Low | Main form card — first field label ('HSN Code:') | The form label 'HSN Code:' includes a trailing colon, which is inconsistent with the sibling labels 'Type *' and 'Description *' in the same form (and other forms in this module). | Remove the trailing colon from 'HSN Code:' so all form field labels follow a consistent punctuation style ('HSN Code *'). |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase 'RESET' and 'SAVE' button heights from 32px to at least 36px–40px for better pointer and touch accessibility.
  - Standardize the heading and label punctuation by removing the colons in 'HSN Code: Edit' and 'HSN Code:' to match 'Tax Group Add'/'Tax Group Edit'.
  - Utilize the full card width for the 2-column form grid (or use a narrower centered card) to eliminate the large empty space on the right side of the card.

### 61. screen-29 — Tax Group List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/taxgroup/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-29](audit/screenshots/screen-29-viewport.png) | Full-page: `audit/screenshots/screen-29-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Table toolbar, table row action column, and pagination footer | DOM signals report smallTargets(<36px)=8 total, of which 5 are in the content area: the 'Columns' icon button (30x30px) in the table toolbar, the row action '⋮' button (32x32px), and the three pagination buttons ('Go to previous page', 'page 1', 'Go to next page', all 26x26px). | Increase the minimum interactive hit area of the Columns button, row action button, and pagination buttons to at least 36x36px (ideally 40x40px). |
| [Accessibility] | Medium | Table row 1, ACTION column ('⋮' button) | The row action '⋮' button in the 'ACTION' column has a generic accessible label of 'BUTTON' instead of describing the action or row context. | Set a descriptive aria-label on the row action trigger, such as 'Actions for GST 5'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase touch/click target sizes of the 'Columns' button (30x30px), row action '⋮' button (32x32px), and pagination controls (26x26px) to at least 36x36px.
  - Replace the generic 'BUTTON' accessible name on the row action menu trigger with a row-specific label (e.g., 'Actions for GST 5').
  - Style the static 'Rows per page' label in neutral body text color rather than link-blue so it does not look like a clickable link, and add a subtle border/background to the 'Columns' icon button for clearer affordance.

### 62. screen-32 — Tax List (Product Services) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/tax/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`13`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-32](audit/screenshots/screen-32-viewport.png) | Full-page: `audit/screenshots/screen-32-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Table toolbar, table row action column, and pagination footer | DOM signals report smallTargets(<36px)=13 total, of which 10 are in the content area: the 'Columns' icon button (30x30px), all 6 row action '⋮' buttons (32x32px each), and the 3 pagination buttons ('Go to previous page', 'page 1', 'Go to next page', 26x26px each). | Increase the minimum interactive hit area of the Columns button, row action buttons, and pagination buttons to at least 36x36px (ideally 40x40px). |
| [Accessibility] | Medium | Table rows 1–6, ACTION column ('⋮' buttons) | All 6 row action '⋮' buttons in the 'ACTION' column have the generic accessible label 'BUTTON' instead of describing the action or row context. | Set a descriptive aria-label on each row action trigger, such as 'Actions for IGST' or 'Actions for CGST 6'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase touch/click target sizes of the 'Columns' button (30x30px), row action '⋮' buttons (32x32px), and pagination controls (26x26px) to at least 36x36px.
  - Replace the generic 'BUTTON' accessible name on each row's '⋮' menu trigger with a row-specific label (e.g., 'Actions for IGST').
  - Style the static 'Rows per page' label in neutral body text color instead of link-blue, and add a subtle border/background to the 'Columns' icon button for clearer affordance.

### 63. screen-63 — Sales Estimate View (SalesModule) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/18
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `1.5/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-63](audit/screenshots/screen-63-viewport.png) | Full-page: `audit/screenshots/screen-63-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Spelling/Copy] | Medium | Estimate header, metadata table, totals breakdown, and Declaration footer | Currency values in the totals table include a stray period after the Rupee symbol ('₹.36,766.65', '₹.0.00', '₹.1,838.34', '₹.112,874.00'). Additionally, header/metadata copy mixes 'Estimate : FW/20-18' (space before colon) with 'Estimation No: FW/20-18' and omits a trailing period on the Declaration sentence. | Remove the stray period after '₹', remove the space before the colon in 'Estimate: FW/20-18', standardize 'Estimate' vs 'Estimation', and add a period at the end of the Declaration. |
| [Visual/Media] | Medium | Estimate metadata table above 'Bill To' | The left half of the 2-column metadata box above 'Bill To' is a large empty bordered rectangle with no content, while 'Estimation No', 'Estimation Date', 'Payment Due', and 'Sales Person' occupy only the right half. | Populate the left cell with relevant estimate metadata (e.g., Customer Reference / Place of Supply) or remove the empty left cell and span the metadata cleanly. |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Accessibility
- **Scope for UX Improvement:**
  - Top-align 'Total In Words' inside its cell instead of leaving a large blank vertical gap above it.
  - Add a direct 'Convert to Sales Order' or 'Download PDF' primary action in the top toolbar alongside 'Edit' and 'Print'.

### 64. screen-67 — Sales Order View (SalesModule) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/36
- **Score Breakdown:** Alignment `1.5/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-67](audit/screenshots/screen-67-viewport.png) | Full-page: `audit/screenshots/screen-67-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Alignment] | Low | Order metadata table and Total In Words summary cell | In the order metadata grid above 'Bill To', the entire left half (spanning all 6 rows) is an empty bordered cell, leaving the metadata block visually unbalanced; in the summary section, 'Total In Words' is pushed to the bottom of a tall cell with large empty whitespace above it. | Use the left metadata cell for relevant order/customer details (e.g., Shipping/Billing summary or Cost Center) or collapse the empty column, and top-align 'Total In Words' to match the summary rows. |
| [Spelling/Copy] | Low | Document header, line-item table header, and summary breakdown | Minor copy/formatting inconsistencies: 'Order : 34' has an extra space before the colon, the line-item header 'ROW TOTAL' is all-caps while sibling headers ('Name', 'Qty', 'Price') are Title Case, 'Round off:' uses lowercase 'o', and currency values use '₹.' with a period (e.g., '₹.17,921.43', '₹.54,123.21'). | Standardize to 'Order: 34', 'Row Total', 'Round Off:', and '₹17,921.43'. |

- **Clean Categories (None detected):** Spacing, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Populate or remove the large empty bordered cell on the left side of the Order No/Order Date metadata table.
  - Top-align the 'Total In Words' block in the summary table so it aligns with 'Sub Total:'.
  - Standardize table header casing ('Row Total') and remove the period after the '₹' currency symbol.

### 65. screen-74 — Sales Payment Add (SalesModule) — **9.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`6`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-74](audit/screenshots/screen-74-viewport.png) | Full-page: `audit/screenshots/screen-74-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | 'Payment Date *' datepicker button and bottom-right form action buttons ('RESET', 'SAVE') | 3 content-area buttons are below the 36px minimum target size (6 total minus 3 shared shell buttons): 'Choose date' calendar icon button (34x34px), 'RESET' button (90x32px), and 'SAVE' button (95x32px). | Increase the height of the 'Choose date' icon button and the 'RESET' and 'SAVE' action buttons to at least 36px. |
| [Visual/Media] | Low | Form fields ('Accounts *' dropdown) and 'Pending Sales Order' summary block | The 'Accounts *' dropdown displays dark black text for 'Select' with a very faint grey chevron arrow, whereas 'Currency *', 'Payment Mode *', 'Prefix', and 'Category' display muted grey placeholder text for 'Select' with a dark chevron arrow. Additionally, in the 'Pending Sales Order' summary block, 'Bill Amount:' uses bold dark text while 'Order No:' and 'Order Date:' use regular muted grey text. | Standardize the placeholder text color and chevron icon contrast across all select dropdowns, and apply consistent label weight/color across 'Order No:', 'Order Date:', and 'Bill Amount:'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow
- **Scope for UX Improvement:**
  - Add a placeholder (e.g., 'Search customer...') to the 'Customer Name *' field to match the other text inputs and clarify that it is searchable.
  - Add a brief legend near the top of the form explaining that '*' indicates required fields.
  - Group the 'Order No:', 'Order Date:', and 'Bill Amount:' summary fields into a subtle bordered card or aligned key-value list to visually balance them next to the 'Pending Sales Order' table.

### 66. screen-02 — Stock Adjustment List (Inventory) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/stockadjustment/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-02](audit/screenshots/screen-02-viewport.png) | Full-page: `audit/screenshots/screen-02-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Truncation/Overflow] | High | Main data table, rightmost column ('UOM') | The rightmost visible column header 'UOM' is clipped to 'U' and cell values ('PCS') are clipped to 'P' at the right edge of the table container with no visible horizontal scrollbar, hiding the remainder of the column and any subsequent columns. | Adjust column widths/flex distribution so all columns fit within the 1440px container, or enable a clearly visible horizontal scrollbar on the table wrapper. |
| [Accessibility] | Medium | Top-right table toolbar ('Columns' button) and bottom-right pagination bar | DOM signals report smallTargets(<36px)=8 total, including 5 content-area controls below 36px: 'Columns' icon button (30x30px) in the top-right toolbar and 4 pagination buttons ('Go to previous page', 'page 1', 'Go to page 2', 'Go to next page', each 26x26px) in the bottom-right footer. | Increase the hit target size of the 'Columns' button and pagination controls to at least 36x36px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add an 'Actions' column or clickable row affordance so users can view or edit individual stock adjustment entries directly from the list.
  - Format the 'DATE' column in a human-readable locale format (e.g., '01 Dec 2026') or add a date-range filter alongside the search input.

### 67. screen-04 — Stock Wastage List (Inventory) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/stockwastage/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-04](audit/screenshots/screen-04-viewport.png) | Full-page: `audit/screenshots/screen-04-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Truncation/Overflow] | High | Main data table, rightmost column ('UOM') | The rightmost visible column header 'UOM' is clipped to 'U' and cell values ('PCS') are clipped to 'P' at the right edge of the table container with no visible horizontal scrollbar, hiding the remainder of the column and any subsequent columns. | Adjust column widths/flex distribution so all columns fit within the 1440px container, or enable a clearly visible horizontal scrollbar on the table wrapper. |
| [Accessibility] | Medium | Top-right table toolbar ('Columns' button) and bottom-right pagination bar | DOM signals report smallTargets(<36px)=7 total, including 4 content-area controls below 36px: 'Columns' icon button (30x30px) in the top-right toolbar and 3 pagination buttons ('Go to previous page', 'page 1', 'Go to next page', each 26x26px) in the bottom-right footer. | Increase the hit target size of the 'Columns' button and pagination controls to at least 36x36px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Visual/Media
- **Scope for UX Improvement:**
  - Add a 'Wastage Qty' or 'Reason' column to the default table view so users can see wastage amounts without opening each record.
  - Provide a date-range or cost-center filter in the toolbar alongside the search input for faster auditing of wastage entries.

### 68. screen-82 — Customer Sales Invoice View (SalesModule) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/customersalesinvoicereturn/1/view/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `1.5/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-82](audit/screenshots/screen-82-viewport.png) | Full-page: `audit/screenshots/screen-82-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Spelling/Copy] | Medium | Right-hand status card | Right-hand status card uses 'Create Invoice' and 'Send Invoice' on a Customer Sales Invoice Return view, and mixes capitalization between 'Created On:' and 'Last Sent on:'. | Update headings to 'Create Invoice Return' / 'Send Invoice Return' (or 'Return') and standardize capitalization to 'Created On:' and 'Last Sent On:'. |
| [Spelling/Copy] | Low | Invoice document header and metadata box | Header displays 'Invoice Return No : 1' with a space before the colon, which is duplicated immediately below in the metadata table as 'Invoice Return No: 1' without a space. | Remove the duplicate display or standardize punctuation to 'Invoice Return No: 1'. |
| [Spelling/Copy] | Low | Line-item table header | Column header 'ROW TOTAL' is all-uppercase while sibling headers 'Name', 'Qty', and 'Price' use title case. | Change 'ROW TOTAL' to 'Row Total' for consistent header casing. |
| [Spelling/Copy] | Low | Invoice summary rows | Summary amounts use '₹.' with a trailing period ('₹.16,190.48', '₹.0.00', '₹.809.52', '₹.17,000.00'). | Remove the period after the rupee symbol (e.g., '₹16,190.48'). |

- **Clean Categories (None detected):** Alignment, Spacing, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Remove or populate the empty left cell in the 2-column metadata box above 'Return From' so there is no blank bordered box.
  - Eliminate the duplicate 'Invoice Return No : 1' label in the header/metadata box and standardize currency formatting without the trailing dot after '₹'.
  - Update the right-hand activity card labels to reflect 'Invoice Return' rather than 'Invoice'.

### 69. screen-30 — Tax Add (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-30](audit/screenshots/screen-30-viewport.png) | Full-page: `audit/screenshots/screen-30-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Form card: 'Start Date' / 'End Date' calendar buttons and bottom-right 'RESET' / 'SAVE' buttons | DOM signals report smallTargets(<36px)=7 total, of which 4 are in the content area: both 'Choose date' calendar icon buttons (34x34px), the 'RESET' button (90x32px), and the 'SAVE' button (95x32px). | Increase the height/size of the 'Choose date' buttons and the 'RESET'/'SAVE' action buttons to at least 36px (ideally 40px). |
| [Accessibility] | Low | Form card: 'Start Date' and 'End Date' calendar icon buttons | Both 'Start Date' and 'End Date' calendar trigger buttons share the identical accessible label 'Choose date' without indicating which date field they control. | Use distinct accessible labels: 'Choose start date' and 'Choose end date'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase the height of 'RESET' (90x32px), 'SAVE' (95x32px), and both 'Choose date' buttons (34x34px) to at least 36px, and give the date buttons distinct aria-labels ('Choose start date' / 'Choose end date').
  - Expand the 2-column form grid to fill the card width (or constrain the card width) to eliminate the ~30% empty space on the right side of the card above 'RESET'/'SAVE'.
  - Replace the developer-style 'Is Display' checkbox label with clearer copy such as 'Display' or 'Show in Lists'.

### 70. screen-31 — Tax Edit (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/tax/1/edit/7
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-31](audit/screenshots/screen-31-viewport.png) | Full-page: `audit/screenshots/screen-31-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Form card: 'Start Date' / 'End Date' calendar buttons and bottom-right 'RESET' / 'SAVE' buttons | DOM signals report smallTargets(<36px)=7 total, of which 4 are in the content area: both 'Choose date' calendar icon buttons (34x34px), the 'RESET' button (90x32px), and the 'SAVE' button (95x32px). | Increase the height/size of the 'Choose date' buttons and the 'RESET'/'SAVE' action buttons to at least 36px (ideally 40px). |
| [Accessibility] | Low | Form card: 'Start Date' and 'End Date' calendar icon buttons | Both 'Start Date' and 'End Date' calendar trigger buttons share the identical accessible label 'Choose date' without indicating which date field they control. | Use distinct accessible labels: 'Choose start date' and 'Choose end date'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase the height of 'RESET' (90x32px), 'SAVE' (95x32px), and both 'Choose date' buttons (34x34px) to at least 36px, and give the date buttons distinct aria-labels ('Choose start date' / 'Choose end date').
  - Balance the form card layout by expanding the 2-column inputs across the card width or constraining the card width so the right ~30% is not empty.
  - Replace the developer-style 'Is Display' checkbox label with clearer copy such as 'Display' or 'Show in Lists'.

### 71. screen-01 — Inventory Stock (Inventory) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventorystock/list/page/1
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`8`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-01](audit/screenshots/screen-01-viewport.png) | Full-page: `audit/screenshots/screen-01-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Top-right table toolbar ('Columns' button) and bottom-right pagination bar | DOM signals report smallTargets(<36px)=8 total, including 5 content-area controls below 36px: 'Columns' icon button (30x30px) in the top-right toolbar and 4 pagination buttons ('Go to previous page', 'page 1', 'Go to page 2', 'Go to next page', each 26x26px) in the bottom-right footer. | Increase the hit target size of the 'Columns' button and pagination controls to at least 36x36px (e.g., 36x36px min-width/min-height with centered icons). |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Display 'Current Stock' and 'Minimum Stock' columns by default (or add a tooltip/badge) so users can immediately see why rows are highlighted in peach for 'Current Stock Less than Minimum Stock'.
  - Clarify whether the peach-colored 'Current Stock Less than Minimum Stock' indicator in the header is a static legend or an interactive filter toggle.
  - Add a category header above rows 1–6 (matching 'Milk Products' and 'Spare Parts' below) for consistent grouping.

### 72. screen-08 — Inventory Transit View (Inventory) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/inventorytransit/1/view/19
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `1.5/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-08](audit/screenshots/screen-08-viewport.png) | Full-page: `audit/screenshots/screen-08-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Visual/Media] | Low | Main card > Item table row 1 and table header right edge | In the items table, the 'S.No' value ('1') is rendered in a smaller regular-weight font while 'Name' ('Battery 12V 35Ah (BAT-12V-35)'), 'Qty' ('10.000'), and 'UOM' ('PCS') are rendered larger and bold, and the light-blue table header has a trailing empty space on the right left over from the Add form's delete-button column. | Apply consistent typography across all cells in the item row and extend the 'UOM' column or remove the unused trailing header space in read-only View mode. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Accessibility
- **Scope for UX Improvement:**
  - Display the record's current Status badge (e.g., 'Accepted', 'New', 'Rejected' as shown in screen-06) in the metadata header so users viewing a transit record can immediately see its approval state.
  - Unify the font size and weight of the 'S.No' cell ('1') with the rest of the table row and remove the trailing empty space in the table header.
  - Add a 'Print' or 'Edit' secondary action next to 'BACK' when appropriate for quick workflow navigation.

### 73. screen-19 — UOM Add (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-19](audit/screenshots/screen-19-viewport.png) | Full-page: `audit/screenshots/screen-19-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Low | Form card footer ('RESET' and 'SAVE' buttons) | DOM reports smallTargets(<36px)=5. In the content area, both primary form action buttons—'RESET' (90x32) and 'SAVE' (95x32)—have a height of 32px, below the 36px minimum touch target threshold. | Increase button height (via vertical padding or min-height) to at least 36px-40px for 'RESET' and 'SAVE'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase the height of 'RESET' and 'SAVE' buttons from 32px to 38-40px to improve touch target ergonomics and visual prominence.
  - Expand the 'Name *' and 'Notes' fields to evenly fill the 2-column card width (currently ~30% of the card right side is unused whitespace).
  - Add helper/validation hint text under 'Name *' (e.g., max length or uniqueness rule) to prevent submission errors.

### 74. screen-20 — UOM Edit (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product-service/uom/1/edit/20
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`5`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-20](audit/screenshots/screen-20-viewport.png) | Full-page: `audit/screenshots/screen-20-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Low | Form card footer ('RESET' and 'SAVE' buttons) | DOM reports smallTargets(<36px)=5. In the content area, both form action buttons—'RESET' (90x32) and 'SAVE' (95x32)—have a height of 32px, below the 36px minimum touch target threshold. | Increase button height (via vertical padding or min-height) to at least 36px-40px for 'RESET' and 'SAVE'. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase the height of 'RESET' and 'SAVE' buttons from 32px to 38-40px to meet touch target guidelines.
  - Balance the 2-column form grid so the 'Name *' input and 'Notes' textarea utilize the unused ~30% horizontal space on the right side of the card.
  - Disable or visually differentiate 'SAVE' when no changes have been made (dirty-state tracking), and clarify whether 'RESET' reverts to original values or clears the form.

### 75. screen-27 — Tax Group Add (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/add
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`7`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-27](audit/screenshots/screen-27-viewport.png) | Full-page: `audit/screenshots/screen-27-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Form card — 'Start Date' / 'End Date' calendar buttons ('Choose date') and card footer ('RESET', 'SAVE') | DOM signals report smallTargets(<36px)=7; excluding the 3 shared navbar buttons, 4 content-area buttons are under 36px: two 'Choose date' calendar icon buttons (34x34px) and 'RESET' (90x32px) and 'SAVE' (95x32px). | Increase the 'Choose date' button dimensions to at least 36x36px and increase 'RESET' and 'SAVE' button heights to at least 36px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase the 'Choose date' calendar buttons (34x34px) and 'RESET' / 'SAVE' buttons (32px height) to at least 36px to meet touch-target guidelines.
  - Add brief helper text near the 'Is Display' checkbox to clarify where the tax group is shown or hidden when toggled.
  - Expand the 2-column form grid across the full width of the card (or center a narrower card) to reduce unused whitespace on the right.

### 76. screen-28 — Tax Group Edit (Product Services) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/setting/taxgroup/1/edit/4
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`10`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-28](audit/screenshots/screen-28-viewport.png) | Full-page: `audit/screenshots/screen-28-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Form card — 'Intra Group'/'Inter Group' selected chips, 'Start Date'/'End Date' calendar buttons, and card footer ('RESET', 'SAVE') | DOM signals report smallTargets(<36px)=10; excluding the 3 shared navbar buttons, 7 content-area interactive elements are under 36px: 3 selected tax-group chips ('SGST' 92x24px, 'CGST 2.5' 112x24px, 'IGST' 87x24px), 2 'Choose date' buttons (34x34px), and 'RESET' (90x32px) / 'SAVE' (95x32px). | Increase chip height/hit-target padding (especially around the remove 'x' button) to at least 32px–36px, and increase 'Choose date', 'RESET', and 'SAVE' button heights to at least 36px. |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Increase touch-target sizes for the selected tax-group chips (24px height), 'Choose date' buttons (34x34px), and 'RESET' / 'SAVE' buttons (32px height) to >= 36px.
  - Visually group or nest selected 'Intra Group' and 'Inter Group' chips closer to their input fields so the association remains clear when multiple chips are added.
  - Expand the 2-column form grid across the full card width to balance the layout and remove unused right-side whitespace.

### 77. screen-52 — Good Received Note View (Purchase) — **9.5 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchase/goodsReceivedNote/1/view/3
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `1.5/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`4`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-52](audit/screenshots/screen-52-viewport.png) | Full-page: `audit/screenshots/screen-52-full.png`

| Category | Severity | Exact Location | Observed Defect | Specific CSS / Copy Fix |
|---|---|---|---|---|
| [Accessibility] | Medium | Detail card > Attachments chip | DOM signals report 4 small targets (<36px), 1 of which is in the content area: the interactive attachment chip "Untitled design (6).png" is rendered as a <div> measuring 143x24px (below 36px minimum height and lacking a semantic button/link element). | Render the attachment item as a semantic <button> or <a> element with a minimum height/hit area of 36px and clear accessible label (e.g., "Download Untitled design (6).png"). |

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media
- **Scope for UX Improvement:**
  - Add an "Edit" and "Print / Export PDF" action button next to "BACK" in the page header so users can act directly from the View screen.
  - Display a total summary (e.g., total line items and total delivered quantity) below the line-items table for quick verification.

### 78. screen-13 — Products View (Product Services) — **10.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/product/1/view/30
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-13](audit/screenshots/screen-13-viewport.png) | Full-page: `audit/screenshots/screen-13-full.png`

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Add an 'Edit' action button next to 'BACK' in the Product View header so users can navigate directly from viewing a product to editing it.
  - Replace bare '-' dashes on unset optional fields (COMPANY, SUPPLIER, DESCRIPTION, QR CODE) with muted placeholder text such as 'Not specified' for clearer scannability.

### 79. screen-45 — Purchase Payment View (Purchase) — **10.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchaseAdvPayReceipt/1/view/133
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-45](audit/screenshots/screen-45-viewport.png) | Full-page: `audit/screenshots/screen-45-full.png`

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Format currency values with thousands separators (e.g., '₹ 25,000.00' instead of '₹ 25000.00') to match the list view and improve scannability.
  - Render the Status value ('used') as a capitalized, color-coded status badge ('Used') for clearer visual hierarchy.
  - Add an 'Edit' or 'Print Receipt' action button next to 'BACK' in the header so users can act directly from the detail view.

### 80. screen-48 — Purchase Payment Return View (Purchase) — **10.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/purchasepaymentreturn/1/view/124
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-48](audit/screenshots/screen-48-viewport.png) | Full-page: `audit/screenshots/screen-48-full.png`

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Format 'Return Amount' with thousands separators ('₹ 2,500.00' instead of '₹ 2500.00') to match the Purchase Payment Return list view.
  - Display the linked Advance / Debit Note reference on this view so users can trace which advance payment the return was applied against.
  - Add a 'Print / Download' or 'Edit' action button next to 'BACK' in the page header for faster workflows.

### 81. screen-75 — Sales Payment View (SalesModule) — **10.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepayment/1/view/15
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-75](audit/screenshots/screen-75-viewport.png) | Full-page: `audit/screenshots/screen-75-full.png`

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Render the 'Status' value ('used') as a styled, title-cased status badge/pill (e.g., 'Used') for quicker visual scanning.
  - Format currency amounts with consistent locale thousand separators (e.g., '₹ 1,000.00' instead of '₹ 1000.00') to match the Sales Payment list view.
  - Provide contextual header or footer actions (e.g., Edit, Print Receipt) alongside the 'BACK' button for common view-page workflows.

### 82. screen-78 — Sales Payment Return View (SalesModule) — **10.0 / 10**

- **URL:** https://lbscsv2react.accozen.co.in/v2/#/advancepaymentreturn/1/view/57
- **Score Breakdown:** Alignment `2.0/2` | Spacing `2.0/2` | Copy `2.0/2` | Visual `2.0/2` | Accessibility `2.0/2`
- **DOM Signals:** Overflow=`False` (1440/1440px), BrokenImgs=`0`, MissingAlt=`0`, SmallTargets(<36px)=`3`, MissingTitle=`False`, MissingH1=`True`
- **Screenshots:** ![screen-78](audit/screenshots/screen-78-viewport.png) | Full-page: `audit/screenshots/screen-78-full.png`

- **Clean Categories (None detected):** Alignment, Spacing, Spelling/Copy, Truncation/Overflow, Visual/Media, Accessibility
- **Scope for UX Improvement:**
  - Add quick action buttons (such as Edit, Print, or Download Receipt) alongside 'BACK' so users can act directly from the detail view.
  - Display a clearer empty-value state (e.g., 'Not provided') instead of a bare hyphen '-' for optional fields like Company Name, Prefix, and Comments.
  - Highlight Return Amount and Payment Mode with a subtle summary badge or emphasis style for faster scanning.


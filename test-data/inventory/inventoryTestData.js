/**
 * Test data - every value below is taken from the Playwright codegen recording.
 * Change a value here and all specs follow.
 */
export const D = {
    // Inventory Stock filters (recording)
    searchText: 'Milk',
    sku: '101',
    category: 'Milk Products',
    otherCategory: 'Spare Parts',
    costCenter: 'Sivakasi',
    mainBranch: 'Main Branch',
    // Stock Adjustment / Stock Wastage entries (recording)
    stockProduct: 'AC Compressor (AC-COMP-001)',
    stockSku: 'AC-COMP-001',
    secondProduct: 'Brake Disc – Front (BRK-DISC-',
    adjustmentThirdProduct: 'Clutch Release Bearing (CLT-',
    wastageThirdProduct: 'Engine Oil 5W-30 – 4L (ENG-',
    // Inventory Transit entries (recording)
    transitProduct: 'Battery 12V 35Ah (BAT-12V-35)',
    transitSku: 'BAT-12V-35',
    transitProduct2: 'Front Shock Absorber (SHK-FR-',
    transitProduct3: 'Radiator Fan Motor (RAD-FAN-',
    // Exceed Min Stock / Stock Trace filters (recording)
    traceProduct: 'AC Cabin Filter (AC-FLT-CAB-',
    traceProduct2: 'Air Filter (FLT-AIR-001)',
    // Common values
    qty: '10',
    decimalQty: '0.5',
    day: 1, // 1st of the month is never a future date, so it is safe for any run date
};

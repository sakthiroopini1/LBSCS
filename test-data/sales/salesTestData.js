const ROUTES = {
  SE_LIST: 'https://lbscsv2react.accozen.co.in/v2/#/salesestimate/list/page/1',
  SE_ADD: 'https://lbscsv2react.accozen.co.in/v2/#/sales/salesestimate/1/add',
  SE_EDIT_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/edit/18',
  SE_VIEW_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/salesestimate/1/view/18',
  SO_LIST: 'https://lbscsv2react.accozen.co.in/v2/#/salesorder/list/page/1',
  SO_ADD: 'https://lbscsv2react.accozen.co.in/v2/#/sales/salesorder/1/add',
  SO_EDIT_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/edit/36',
  SO_VIEW_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/salesorder/1/view/36',
  CUSTOMER_VIEW_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23',
};

const TEST_ENTITIES = {
  PREFIX: 'FW/20',
  INR_LEADS: ['Sakthi Roopini K', 'Balaji', 'Kumar', 'Kannan'],
  USD_LEAD: 'Sakthi USD Customer',
  SALES_PERSON: 'Saratha Stutzen',
  COST_CENTERS: {
    DEFAULT: 'Sivakasi',
    ALT: 'Main Branch',
  },
  ITEMS: {
    LABOUR: {
      search: 'Lab',
      name: 'Labour Charges (1001)',
      uom: 'PCS',
      price: 876,
    },
    AC_COMP: {
      search: 'AC-',
      name: 'AC Compressor (AC-COMP-001)',
      price: 80.95,
    },
    BRAKE_FLUID: {
      search: 'BRK',
      name: 'Brake Fluid DOT 4 (BRK-FLD-DOT4)',
      price: 2.86,
    },
    TAIL_LIGHT: {
      search: 'LGT',
      name: 'Tail Light Assembly (LGT-TAIL-001)',
      price: 18.10,
    },
    WHEEL_BEARING: {
      search: 'WHL',
      name: 'Wheel Bearing - Front (WHL-BRG-FR-001)',
      price: 11.90,
    },
  },
  EXCHANGE_RATE_USD_INR: 100,
};

const TOASTS = {
  SE_ADDED: 'Sales Estimate Added Successfully',
  SE_UPDATED: 'Sales Estimate Updated Successfully',
  SE_DELETED: 'Sales Estimate Deleted Successfully',
  SO_ADDED: 'Sales Order Added Successfully',
  SO_UPDATED: 'Sales Order Updated Successfully',
  SO_DELETED: 'Sales Order Deleted Successfully',
  SO_INVOICED_DELETE_BLOCKED:
    "Sales Order Can't Be Able To Delete Because Order Convert To Invoice",
};

function calcRowTotals({ price, qty, discount = 0, isFlatted = false }) {
  const gross = Number((price * qty).toFixed(2));
  const discAmount = isFlatted
    ? Number(discount.toFixed(2))
    : Number(((gross * discount) / 100).toFixed(2));
  const rowTotal = Number((gross - discAmount).toFixed(2));
  return { gross, discAmount, rowTotal };
}

function calcDocumentTotals({
  subTotal,
  tax = 0,
  insurancePct = 0,
  packingPct = 0,
  roundOff = 0,
}) {
  const insuranceCharge = Number(((subTotal * insurancePct) / 100).toFixed(2));
  const packingCharge = Number(((subTotal * packingPct) / 100).toFixed(2));
  const grandTotal = Number(
    (subTotal + tax + insuranceCharge + packingCharge + roundOff).toFixed(2)
  );
  return { insuranceCharge, packingCharge, grandTotal };
}

function formatDateYMD(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}/${m}/${d}`;
}

module.exports = {
  ROUTES,
  TEST_ENTITIES,
  TOASTS,
  calcRowTotals,
  calcDocumentTotals,
  formatDateYMD,
};

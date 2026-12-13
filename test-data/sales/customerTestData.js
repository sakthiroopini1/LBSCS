const fs = require('fs');
const path = require('path');

const VALID_GSTINS = [
  '33AAACI1607G2Z5',
  '33AAACP1935C1Z0',
  '33AAAAE7273Q1ZB',
];

const TOASTS = {
  REQUIRED: 'Please fill all required fields',
  ADDED: 'Customer Added Successfully',
  UPDATED: 'Customer Updated Successfully',
  DELETED: 'Customer Deleted Successfully',
};

const ROUTES = {
  LIST: 'https://lbscsv2react.accozen.co.in/v2/#/customer/list/page/1',
  ADD: 'https://lbscsv2react.accozen.co.in/v2/#/customer/1/add',
  EDIT_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/customer/1/edit/23',
  VIEW_SAMPLE: 'https://lbscsv2react.accozen.co.in/v2/#/customer/1/view/23',
};

let phoneCounter = 0;

function uniquePhone() {
  phoneCounter += 1;
  const base = String(Date.now()).slice(-7);
  const suffix = String(phoneCounter).padStart(2, '0');
  return `9${base}${suffix}`.slice(0, 10);
}

function uniqueCustomerName(prefix = 'PW Cus') {
  const token = Math.random().toString(36).substring(2, 7).toUpperCase();
  return `${prefix} ${token}`;
}

function buildMinimalCustomer(overrides = {}) {
  return {
    name: uniqueCustomerName(),
    phone: uniquePhone(),
    gstTreatment: 'Consumer',
    billingAddress: '12 South Car Street, Sivakasi',
    billingCountry: 'India',
    billingState: 'Tamil Nadu',
    billingCity: 'Sivakasi',
    ...overrides,
  };
}

function createTempUploadFiles() {
  const dir = path.resolve(__dirname, '../../test-results/tmp-uploads');
  fs.mkdirSync(dir, { recursive: true });

  const validPngPath = path.join(dir, 'valid-doc.png');
  const pngBase64 =
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
  fs.writeFileSync(validPngPath, Buffer.from(pngBase64, 'base64'));

  const validJpgPath = path.join(dir, 'second-doc.jpg');
  fs.writeFileSync(validJpgPath, Buffer.from(pngBase64, 'base64'));

  const exact2MbPath = path.join(dir, 'exact-2mb.png');
  fs.writeFileSync(exact2MbPath, Buffer.alloc(2 * 1024 * 1024, 0));

  const over2MbPath = path.join(dir, 'over-3mb.png');
  fs.writeFileSync(over2MbPath, Buffer.alloc(3 * 1024 * 1024, 0));

  const invalidExePath = path.join(dir, 'malware.exe');
  fs.writeFileSync(invalidExePath, 'MZ-mock-executable');

  const invalidTxtPath = path.join(dir, 'notes.txt');
  fs.writeFileSync(invalidTxtPath, 'Plain text file');

  return {
    dir,
    validPngPath,
    validJpgPath,
    exact2MbPath,
    over2MbPath,
    invalidExePath,
    invalidTxtPath,
  };
}

module.exports = {
  VALID_GSTINS,
  TOASTS,
  ROUTES,
  uniquePhone,
  uniqueCustomerName,
  buildMinimalCustomer,
  createTempUploadFiles,
};

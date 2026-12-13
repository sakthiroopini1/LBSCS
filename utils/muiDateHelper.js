const { expect } = require('@playwright/test');

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Fill any MUI X DatePicker [role="group"] via its Select date modal dialog.
 */
async function fillMuiDateGroup(page, groupLocator, { year, month, day }) {
  const targetYear = Number(year);
  const targetMonth = Number(month);
  const yStr = String(year);
  const dStr = String(Number(day));

  const yearSpin = groupLocator.getByRole('spinbutton', { name: 'Year' });
  const chooseBtn = groupLocator.getByRole('button', { name: /Choose date/i });

  await chooseBtn.click();
  const dialog = page.getByRole('dialog', { name: 'Select date' });
  await expect(dialog).toBeVisible({ timeout: 5000 });

  const headerRegex = new RegExp(`^(${MONTHS.join('|')})\\s+(\\d{4})$`);
  const readDisplayedHeader = async () => {
    const label = dialog.getByText(headerRegex).first();
    await expect(label).toBeVisible({ timeout: 5000 });
    const match = (await label.innerText()).trim().match(headerRegex);
    return {
      month: MONTHS.indexOf(match[1]) + 1,
      year: Number(match[2]),
    };
  };

  const initial = await readDisplayedHeader();
  if (initial.year !== targetYear) {
    await dialog.getByRole('button', { name: /switch to year view/i }).click();
    await dialog.getByRole('radio', { name: yStr, exact: true }).click();
  }

  const afterYear = await readDisplayedHeader();
  const diff = (targetYear - afterYear.year) * 12 + (targetMonth - afterYear.month);
  if (diff !== 0) {
    const btnName = diff > 0 ? 'Next month' : 'Previous month';
    for (let i = 0; i < Math.abs(diff); i++) {
      await dialog.getByRole('button', { name: btnName }).click();
    }
  }

  const dayCell = dialog.getByRole('gridcell', { name: dStr, exact: true }).first();
  await expect(dayCell).toBeVisible({ timeout: 5000 });
  await dayCell.click();
  const okBtn = dialog.getByRole('button', { name: 'OK', exact: true });
  if (await okBtn.isVisible({ timeout: 500 }).catch(() => false)) {
    await okBtn.click();
  }
  await expect(dialog).toHaveCount(0);
  await expect(yearSpin).toHaveText(yStr);
}

/**
 * Read YYYY, MM, DD spinbutton texts from a MUI X DatePicker [role="group"].
 */
async function readMuiDateParts(groupLocator) {
  const year = (await groupLocator.getByRole('spinbutton', { name: 'Year' }).innerText()).trim();
  const month = (await groupLocator.getByRole('spinbutton', { name: 'Month' }).innerText()).trim();
  const day = (await groupLocator.getByRole('spinbutton', { name: 'Day' }).innerText()).trim();
  return { year, month, day, formatted: `${year}/${month}/${day}` };
}

module.exports = {
  MONTHS,
  fillMuiDateGroup,
  readMuiDateParts,
};

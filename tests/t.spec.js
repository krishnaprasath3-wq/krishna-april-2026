import { test, expect } from '@playwright/test';

test('webtable', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');

    const table = page.locator('//table[@id="productTable"]');
    const rowLocator = table.locator('tbody tr');
    const columnLocator = table.locator('thead tr th');

    console.log('rows:', await rowLocator.count());
    console.log('columns:', await columnLocator.count());

    const selectRow = rowLocator.filter({
        has: page.locator('td'),
        hasText: 'Wireless Earbuds'
    });
    await selectRow.locator('//input[@type="checkbox"]').check();

    await page.waitForTimeout(3000);

    await product(rowLocator, page, 'Tablet');
    await product(rowLocator, page, 'Smartphone');
    await page.waitForTimeout(3000);

    const pageLinks = page.locator('//ul[@id="pagination"]//a');
    console.log('no of pages:', await pageLinks.count());

    for (let p = 0; p < await pageLinks.count(); p++) {
        if (p > 0) {
            await pageLinks.nth(p).click();
            await page.waitForTimeout(1000);
        }

        const currentRows = page.locator('//table[@id="productTable"]/tbody/tr');

        for (let i = 0; i < await currentRows.count(); i++) {
            const row = currentRows.nth(i);
            const tds = row.locator('td');

            for (let j = 0; j < await tds.count() - 1; j++) {
                console.log(await tds.nth(j).textContent());
            }
        }
    }

    await page.waitForTimeout(7000);
});

async function product(rowLocator, page, name) {
    const selectRow = rowLocator.filter({
        has: page.locator('td'),
        hasText: name
    });                                              
    await selectRow.locator('//input[@type="checkbox"]').check();
}                                                    
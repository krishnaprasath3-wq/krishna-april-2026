import {test ,expect} from '@playwright/test'
test('report1' , async({page}) =>
{
    await page.goto('https://www.demoblaze.com/#')
    await expect(page).toHaveTitle('STORE')
})

test('report2' , async({page}) =>
{
    await page.goto('https://www.opencart.com/index.php?route=cms/demo')
    await expect(page).toHaveTitle('OpenCart - Demo')
})

test('report3' , async({page}) =>
{
    await page.goto('https://demo.nopcommerce.com/register')
    await expect(page).toHaveTitle('nopCommerce demo store. Register')
})
import {test , expect} from '@playwright/test'

test('assertion' , async({page}) =>
{
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics')

    //toHaveURL

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics')

    //toHaveTitle   

    await expect(page).toHaveTitle('nopCommerce demo store. Register')

    //toHaveText
    await expect(page.locator('//div[@class="page-title"]')).toHaveText('Register')

    //toHaveAttribute
    await expect(page.locator('//input[@id="FirstName"]') ).toHaveAttribute('id' ,'FirstName')

    //toBeEnabled
    await expect(page.locator('//button[@id="register-button"]')).toBeEnabled()

    //toContainText
    await expect(page.locator('//span[@class="footer-disclaimer"]')).toContainText('Copyright © 2026')

    //toBeChecked
    await expect(page.locator('//input[@id="NewsLetterSubscriptions_0__IsActive"]')).toBeChecked()

        
    }
})
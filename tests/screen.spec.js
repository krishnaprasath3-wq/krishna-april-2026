import { test, expect } from '@playwright/test'

test('assertionTopic', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/register')

    await page.locator('.header-logo').screenshot({path:'screenshot.png'})
   await page.waitForTimeout(3000) })
import { test, expect } from '@playwright/test'

test('assertionTopic', async ({ page }) => {
    await page.goto('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics')

    await expect(page).toHaveURL('https://demo.nopcommerce.com/register?returnUrl=%2Felectronics')
  await expect(page).toHaveTitle('nopCommerce demo store. Register')
})
import { test, expect } from '@playwright/test'

test('pick', async ({ page }) => {
    await page.goto('https://www.youtube.com/')

    await page.getByRole('combobox', { name: 'Search' }).click()
    await page.getByRole('combobox', { name: 'Search' }).fill('sdet qa playwright javascript')
    await page.getByRole('button', { name: 'Search', exact: true }).click()

    await page.getByRole('link', { name: 'Playwright with Javascript tutorials' }).click();
    // Add your locator and action here
    // Example: await page.locator('button').click()
})

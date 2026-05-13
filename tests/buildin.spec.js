import { test, expect } from '@playwright/test';

test('builtin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  //getByAltText() image of orangehrm logo
  await expect (await page.getByAltText('company-branding')).toBeVisible()

  // getByRole () image of orangehrm logo
  await expect (await page.getByRole('img', {name :'company-branding'})).toBeVisible()

  // using xpath image of orange logo
  await expect(await page.locator('//img[@alt="company-branding"]')).toBeVisible()


  //username to orangehrm
  await page.getByPlaceholder('//input[@placeholder="Username"]').fill('Admin')

 await page.fill('//input[@placeholder="Username"]', 'Admin')

 await page.locator('//input[@placeholder="Username"]').fill('Admin')

  //password

  await page.getBylabel('//input[@type="password"]').fill('admin123')

  //login

  await page.getByRole('button', {name :'Login'}).click()

  await page.click('//button[@type="submit"]')

  //getByText()

  await expect(await page.getByText('Login')).toBeVisble()

  await page.locator('//h5[@class="oxd-text oxd-text--h5 orangehrm-login-title"]').textContent()

});

import { test, expect } from '@playwright/test';

test('builtin', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // getByAltText() - image of orangehrm logo
  await expect(page.getByAltText('company-branding')).toBeVisible();

  // getByRole() - image of orangehrm logo
  await expect(page.getByRole('img', { name: 'company-branding' })).toBeVisible();

  // using xpath - image of orangehrm logo
  await expect(page.locator('//img[@alt="company-branding"]')).toBeVisible();

  // username - three valid ways
  await page.getByPlaceholder('Username').fill('Admin');
  await page.fill('//input[@placeholder="Username"]', 'Admin');
  await page.locator('//input[@placeholder="Username"]').fill('Admin');

  // password
  await page.getByPlaceholder('Password').fill('admin123');

  // login - two valid ways
  await page.getByRole('button', { name: 'Login' }).click();
  await page.click('//button[@type="submit"]');

  // getByText() assertion - fixed typo
  await expect(page.getByText('Login')).toBeVisible();

  // textContent() 
  await page.locator('//h5[@class="oxd-text oxd-text--h5 orangehrm-login-title"]').textContent();

});
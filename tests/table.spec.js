import { test, expect } from '@playwright/test';

test('table', async ({ page }) => {
    
    await page.goto('https://testautomationpractice.blogspot.com/');
    
    
    const columns = page.locator('//table[@id="productTable"]//tr/th');
    const rows = page.locator('//table[@id="productTable"]//tbody/tr');
 
    const table = page.locator('//table[@id="productTable"]').innerText()

    console.log('innertext:','table')

    const rowCount = await rows.count();
    const colCount = await columns.count();

    console.log('no of rows:', rowCount);
    console.log('no of columns:', colCount);
    ///console.log(await rows.textContent())
    //method 1 for single select
  const selectrow=rows.filter({
    hasText:'Wireless Earbuds'})

    await selectrow.locator('//input[@type="checkbox"]').click()

  await page.waitForTimeout(5000)

  //method 2 for which select u want  but u must function case written on the outside of test case
await selectproduct(rows,page,'Smartphone'),
await selectproduct(rows,page,'Tablet')

  await page.waitForTimeout(4000)

  

});

async function selectproduct(rows,page,name)
{
    const selectrow=rows.filter({
        hasText:name
    })
    await selectrow.locator('//input[@type="checkbox"]').check()
}


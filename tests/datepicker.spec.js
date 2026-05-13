import { test, expect } from '@playwright/test'

test('enter date into datepicker', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/')

  const year = '2027'
  const month = 'Jan'   
  const date = '30'

  await page.click('#txtDate')

  await page.selectOption('.ui-datepicker-year', year)
  await page.selectOption('.ui-datepicker-month', month)

  await page.click(`//a[@class="ui-state-default"][text()='${date}']`)

  await page.waitForTimeout(3000)
})




test('date' , async({page}) =>
{
    await page.goto('https://testautomationpractice.blogspot.com/')

    const year = '2030'
    const month = 'December'
    const date = '10'

    await page.click('#datepicker')

    while(true){
        const currentmonth = await page.locator('.ui-datepicker-month').textContent()
        const currentyear = await page.locator('.ui-datepicker-year').textContent()

        if(currentmonth === month && currentyear === year)
         break ;

        await page.locator('//a[@title="Next"]').click()
    }

    //await page.click(`//a[@class="ui-state-default"][text()='${date}']`)
    await page.click('#datepicker');

    // Select date 7
    await page.click('//a[text()="7"]');

    await page.waitForTimeout(3000)
})

/*test('startend' , async({page}) =>
{
    await page.goto('https://testautomationpractice.blogspot.com/')

    await page.click('//input[@id="start-date"]')
   await page.click('//a[@class="ui-state-default"][text()="30"]')

    await page.click('//input[@id="end-date"]')
    await page.click('//a[@class="ui-state-default"][text()="26"]')
 await page.waitForTimeout(5000)

})


test('startend', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    // Open date picker
    await page.click('#datepicker');

    // Select date 7
    await page.click('//a[text()="7"]');

});*/
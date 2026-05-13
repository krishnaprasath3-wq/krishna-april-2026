import { test, expect } from '@playwright/test'

test('mouse', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/')

   const mouse= await page.locator("//button[text()='Point Me']")

   await mouse.hover()

   await page.waitForTimeout(3000)

//step 1 method
   //await page.locator('#field1').dblclick()

   //await page.locator('//button[@ondblclick="myFunction1()"]').dblclick()
   
   //step2 method
   const leftclick=await page.locator('#field1')

   await leftclick.click({button :'left' , clickCount :2})

  const rightclick= await page.locator('#field2')

  await rightclick.click({button :'right' , clickCount :2})

   await page.waitForTimeout(3000)



})
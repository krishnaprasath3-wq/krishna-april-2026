import {test , expect} from '@playwright/test'

test('draganddrop' , async({page}) =>{


    await page.goto('https://testautomationpractice.blogspot.com/')

   /* await page.locator('//div[@id="draggable"]').hover()
    await page.mouse.down()
    await page.locator('//div[@id="droppable"]').hover()
    await page.mouse.up()*/
 

  await page.locator('//div[@id="draggable"]').dragTo(page.locator('//div[@id="droppable"]'))
  await page.waitForTimeout(4000)
})


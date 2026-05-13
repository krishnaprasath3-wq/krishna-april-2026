import { test, expect } from '@playwright/test'

test('frame', async ({ page }) => {

    await page.goto('https://ui.vision/demo/webtest/frames/')

    const totalframe=await page.frames()
    console.log('allframes:',totalframe.length)

    // Frame 1
    const page1 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_1.html' })
    await page1.locator('//input[@name="mytext1"]').fill('krishna')
    await page.waitForTimeout(3000)

    // Frame 2
    const page2 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_2.html' })
    await page2.locator('//input[@name="mytext2"]').fill('prasath')
    await page.waitForTimeout(3000)

    // Frame 3
    const page3 = page.frame({ url: 'https://ui.vision/demo/webtest/frames/frame_3.html' })
    await page3.locator('//input[@name="mytext3"]').fill('dhanush')
    await page.waitForTimeout(2000)

    // First set of child frames (page 1 of form)
    const childFrames = page3.childFrames()

    // Radio
    await childFrames[0].locator('//div[@id="i9"]').click()
    await page.waitForTimeout(1500)x

    // Checkbox
    await childFrames[0].locator('//div[@id="i21"]').check()

    // Dropdown 
    await childFrames[0].locator('//div[@role="listbox"]').click()
    await page.waitForTimeout(1000)

    await childFrames[0].locator('[role="option"]:has-text("Yes")').click()
    await page.waitForTimeout(2000)

    // Next button
    await childFrames[0].locator('//span[text()="Next" and @class="NPEfkd RveJvd snByac"]').click()
    await page.waitForTimeout(2000)
   
    const newChildFrames = page3.childFrames()
  
// Short text
await newChildFrames[0].locator('//input[@class="whsOnd zHQkBf"]').fill('hi , how are u ?')
await page.waitForTimeout(2000)

// Long answer  
await newChildFrames[0].locator('//textarea[@class="KHxj8b tL9Q4c"]').fill('today topic is frame and inner frame completed')
await page.waitForTimeout(2000)

// Submit
await newChildFrames[0].locator('//span[text()="Submit"]').click()
await page.waitForTimeout(2000)

})
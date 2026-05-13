import {test , expect} from '@playwright/test'
test ('frame' , async({page}) =>
{
    await page.goto ('https://ui.vision/demo/webtest/frames/')

   const totalframe = await page.frames()
   console.log(totalframe.length)
   
  
 const frame1 =await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_1.html'})
 await frame1.fill('//input[@name="mytext1"]','welcome')

 await page.waitForTimeout(3000)

 const frame2=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_2.html'})
 await frame2.fill('//input[@name="mytext2"]','krishna')
 await page.waitForTimeout(3000)

 const frame3=await page.frame({url:'https://ui.vision/demo/webtest/frames/frame_3.html'})
    await frame3.fill('//input[@name="mytext3"]','prasath')
await page.waitForTimeout(3000)
    const child=await frame3.childFrames()
    await child[0].locator('div#i6').check()
    await page.waitForTimeout(3000)
})
import {test , expect} from '@playwright/test'

test ('rows' , async({page}) =>
{
    await page.goto('https://demoqa.com/webtables')

    const row = await page.locator('//table[@class="-striped -highlight table table-striped table-bordered table-hover"]//tbody/tr')
    const rowcount = await row.count()
    console.log('no of row:', rowcount)

    const column = await page.locator('//table[@class="-striped -highlight table table-striped table-bordered table-hover"]//thead/tr/th')
    const columncount = await column.count()
    console.log('no of column:',columncount)

    for (let i=0;i<rowcount;i++){
        const rowtext=await row.nth(i).textContent()
        console.log(rowtext)
    }

    for(let j=0; j<columncount;j++){
        const columntext =await column.nth(j).textContent()
        console.log(columntext)
    }
})
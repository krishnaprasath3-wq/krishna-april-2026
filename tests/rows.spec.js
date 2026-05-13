import{test , expect} from '@playwright/test'

test ('rowsandcolumns' , async({page}) =>
{
    await page.goto('https://testautomationpractice.blogspot.com/')
    console.log('rowsandcolumns')

    const table =await page.locator('//table[@id="productTable"]')

    const columns = await table.locator('thead tr th')
    console.log ('no of columns:', await columns.count())

    const rows = await table.locator('tbody tr')
    console.log('no fo rows:', await rows.count())

    expect (await rows.count()).toBe(5)
    expect (await columns.count()).toBe(4)

   /*const selectrow=  rows.filter({
        has:page.locator('td'),
        hasText:'Smartwatch'
    })
    await page.waitForTimeout(3000)
 await selectrow.locator('//input[@type="checkbox"]').check()*/
await selectproduct(rows,page,'Smartphone')
await selectproduct(rows,page,'Smartwatch')
await selectproduct(rows,page,'Wireless Earbuds')


})

async function selectproduct(rows,page,productname)

{
    const selectrow= rows.filter({
        has:page.locator('td'),
        hasText:productname
    })
    await selectrow.locator('//input[@type="checkbox"]').check()
    await page.waitForTimeout(3000

    )
}
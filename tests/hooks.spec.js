import { test, expect } from '@playwright/test';

let page; // Shared variable for the file

test.beforeEach(async ({ browser }) => {
    
    page = await browser.newPage();
    await page.goto('https://www.demoblaze.com/');
    await page.click('#login2');
    await page.fill('#loginusername', 'krishna807');
    await page.fill('#loginpassword', 'krishna807');
    await page.getByRole('button', { name: 'Log in' }).click();
    // Use locator assertions instead of timeouts when possible
    await page.waitForSelector('#nameofuser'); 
});

test.afterEach(async () => {
   
    await page.click('#logout2'); 
    await page.close();
});

test ('multi' , async() =>

{const totalcount=await page.$$('.hrefch')

    console.log('count:',totalcount.length)})
test('samsung', async () => {
    await page.click('//a[text()="Samsung galaxy s6"]');

    // FIX: Set up the listener BEFORE the click
    page.on('dialog', async dialog => {
        expect(dialog.message()).toContain('Product added');
        await dialog.accept();
    });

    await page.click('//a[text()="Add to cart"]');
});
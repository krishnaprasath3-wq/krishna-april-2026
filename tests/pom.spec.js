import { test, expect } from '@playwright/test'
import { loginpage } from '../pages/loginpage'
import { homepage } from '../pages/homepage'
import { cartpage } from '../pages/cartpage'

test('login', async ({ page }) => {
    const login = new loginpage(page)
    await login.gotologin()
    await login.login('krishna807', 'krishna807')
    await page.waitForTimeout(3000)

    const home = new homepage(page)
    await home.addproducttocart('Samsung galaxy s6')
    await home.gotocart()
    await page.waitForTimeout(3000)

  // ✅ FIX 4: Pass `page` to cartpage constructor
    const cart = new cartpage(page)
    const status = await cart.checkproductincart('Samsung galaxy s6')

    // ✅ FIX 5: No need for `await` on an already-resolved value
    expect(status).toBeTruthy()
    await page.waitForTimeout(3000)
})
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pom.spec.js >> login
- Location: tests\pom.spec.js:6:5

# Error details

```
Error: page.waitForSelector: Target page, context or browser has been closed
Call log:
  - waiting for locator('#logInModal') to be hidden
    23 × locator resolved to visible <div tabindex="-1" role="dialog" id="logInModal" class="modal fade show" aria-labelledby="logInModalLabel">…</div>

```

# Test source

```ts
  1  | exports.loginpage = class loginpage {
  2  |     constructor(page) {
  3  |         this.page = page
  4  |         this.loginlink = '#login2'
  5  |         this.username = '#loginusername'
  6  |         this.password = '#loginpassword'
  7  |         this.loginbtn = '//button[text()="Log in"]'
  8  |     }
  9  | 
  10 |     async gotologin() {
  11 |         await this.page.goto('https://www.demoblaze.com/index.html')
  12 |     }
  13 | 
  14 |     async login(username, password) {
  15 |         await this.page.locator(this.loginlink).click()
  16 | 
  17 |         // ✅ Wait for modal to fully open before interacting
  18 |         await this.page.waitForSelector('#logInModal', { state: 'visible' })
  19 | 
  20 |         await this.page.locator(this.username).fill(username)
  21 |         await this.page.locator(this.password).fill(password)
  22 | 
  23 |         // ✅ Wait for login button to be enabled and click
  24 |         await this.page.locator(this.loginbtn).waitFor({ state: 'visible' })
  25 |         await this.page.locator(this.loginbtn).click()
  26 | 
  27 |         // ✅ Wait for modal to close confirming successful login
> 28 |         await this.page.waitForSelector('#logInModal', { state: 'hidden' })
     |                         ^ Error: page.waitForSelector: Target page, context or browser has been closed
  29 |     }
  30 | }
```
# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: hooks.spec.js >> samsung
- Location: tests\hooks.spec.js:27:5

# Error details

```
Test timeout of 30000ms exceeded while running "afterEach" hook.
```

# Page snapshot

```yaml
- generic [ref=e1]:
  - text:             
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "PRODUCT STORE" [ref=e4] [cursor=pointer]:
        - /url: index.html
        - img [ref=e5]
        - text: PRODUCT STORE
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "Home (current)" [ref=e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=e10]: (current)
        - listitem [ref=e11]:
          - link "Contact" [ref=e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e13]:
          - link "About us" [ref=e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e15]:
          - link "Cart" [ref=e16] [cursor=pointer]:
            - /url: cart.html
        - listitem
        - listitem [ref=e17]:
          - link "Log out" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e19]:
          - link "Welcome krishna807" [ref=e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=e22]:
    - generic [ref=e25]:
      - list [ref=e26]:
        - listitem [ref=e27] [cursor=pointer]
        - listitem [ref=e28] [cursor=pointer]
        - listitem [ref=e29] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
    - generic [ref=e32]:
      - heading "Samsung galaxy s6" [level=2] [ref=e33]
      - separator [ref=e34]
      - heading "$360 *includes tax" [level=3] [ref=e35]
      - separator [ref=e36]
      - generic [ref=e37]:
        - list:
          - listitem
        - generic [ref=e39]:
          - strong [ref=e40]: Product description
          - paragraph [ref=e41]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
      - separator [ref=e42]
      - link "Add to cart" [active] [ref=e45] [cursor=pointer]:
        - /url: "#"
  - generic [ref=e47]:
    - generic [ref=e50]:
      - heading "About Us" [level=4] [ref=e51]
      - paragraph [ref=e52]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e55]:
      - heading "Get in Touch" [level=4] [ref=e56]
      - paragraph [ref=e57]: "Address: 2390 El Camino Real"
      - paragraph [ref=e58]: "Phone: +440 123456"
      - paragraph [ref=e59]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e63]:
      - img [ref=e64]
      - text: PRODUCT STORE
  - contentinfo [ref=e65]:
    - paragraph [ref=e66]: Copyright © Product Store
```

# Test source

```ts
  1  | import {test , expect} from '@playwright/test'
  2  | 
  3  | let page
  4  | 
  5  | test.beforeEach(async ({browser}) =>
  6  | {
  7  | page = await browser.newPage()
  8  | 
  9  | await page.goto ('https://www.demoblaze.com/')
  10 | 
  11 | await page.click('#login2')
  12 | 
  13 | await page.fill('#loginusername', 'krishna807')
  14 | 
  15 | await page.fill('#loginpassword' , 'krishna807')
  16 | 
  17 | await page.getByRole('button' , {name : 'Log in'}).click()
  18 | 
  19 | await page.waitForTimeout(3000)
  20 | })
  21 | 
> 22 | test.afterEach(async () =>
     |      ^ Test timeout of 30000ms exceeded while running "afterEach" hook.
  23 | {
  24 |     await page.click('logout2')
  25 | })
  26 | 
  27 | test ('samsung' , async() =>
  28 | {
  29 |     await page.click('//a[text()="Samsung galaxy s6"]')
  30 |     await page.click('//a[text()="Add to cart"]')
  31 | 
  32 |     page.on('dialog' , async dialog  =>
  33 |     {
  34 |         await expect(dialog.message()).toContain('Product added')
  35 |         await dialog.accept()
  36 |     }
  37 |     )
  38 | })
```
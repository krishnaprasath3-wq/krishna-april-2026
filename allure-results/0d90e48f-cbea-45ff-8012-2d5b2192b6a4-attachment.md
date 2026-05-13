# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: screen.spec.js >> assertionTopic
- Location: tests\screen.spec.js:3:5

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.screenshot: Test timeout of 30000ms exceeded.
Call log:
  - waiting for locator('.header-logo')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e3]:
      - generic [ref=e4]:
        - img "Icon for demo.nopcommerce.com" [ref=e5]
        - heading "demo.nopcommerce.com" [level=1] [ref=e6]
      - heading "Performing security verification" [level=2] [ref=e7]
      - paragraph [ref=e8]: This website uses a security service to protect against malicious bots. This page is displayed while the website verifies you are not a bot.
  - contentinfo [ref=e12]:
    - generic [ref=e14]:
      - generic [ref=e16]:
        - text: "Ray ID:"
        - code [ref=e17]: 9f91e019ad93c728
      - generic [ref=e18]:
        - generic [ref=e19]:
          - text: Performance and Security by
          - link "Cloudflare" [ref=e20] [cursor=pointer]:
            - /url: https://www.cloudflare.com?utm_source=challenge&utm_campaign=m
        - link "Privacy" [ref=e22] [cursor=pointer]:
          - /url: https://www.cloudflare.com/privacypolicy/
```

# Test source

```ts
  1 | import { test, expect } from '@playwright/test'
  2 | 
  3 | test('assertionTopic', async ({ page }) => {
  4 |     await page.goto('https://demo.nopcommerce.com/register')
  5 | 
> 6 |     await page.locator('.header-logo').screenshot('C:\\Users\\Krishna\\OneDrive\\Desktop\\pwc\\screenshots\\logo.png')
    |                                        ^ Error: locator.screenshot: Test timeout of 30000ms exceeded.
  7 |    await page.waitForTimeout(3000) })
```
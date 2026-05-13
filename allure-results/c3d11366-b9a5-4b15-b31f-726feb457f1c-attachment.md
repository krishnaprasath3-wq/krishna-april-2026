# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: amazon_iphone_black.spec.js >> Amazon iPhone search - Verify iPhone is Black
- Location: tests\amazon_iphone_black.spec.js:3:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('input[type="text"]').first()
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for locator('input[type="text"]').first()

```

# Page snapshot

```yaml
- generic [ref=e2]:
  - generic [ref=e3]:
    - heading "Click the button below to continue shopping" [level=4] [ref=e9]
    - button "Continue shopping" [ref=e18] [cursor=pointer]
  - generic [ref=e21]:
    - link "Conditions of Use & Sale" [ref=e22] [cursor=pointer]:
      - /url: https://www.amazon.in/gp/help/customer/display.html/ref=footer_cou?ie=UTF8&nodeId=200545940
    - link "Privacy Notice" [ref=e23] [cursor=pointer]:
      - /url: https://www.amazon.in/gp/help/customer/display.html/ref=footer_privacy?ie=UTF8&nodeId=200534380
  - generic [ref=e24]: © 1996-2025, Amazon.com, Inc. or its affiliates
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | 
  3   | test('Amazon iPhone search - Verify iPhone is Black', async ({ page }) => {
  4   |   // Step 1: Navigate to Amazon.in homepage
  5   |   console.log('Step 1: Navigating to Amazon.in...');
  6   |   await page.goto('https://www.amazon.in/', { waitUntil: 'domcontentloaded' });
  7   |   await page.waitForTimeout(3000);
  8   |   
  9   |   // Verify Amazon homepage loaded
  10  |   expect(page).toHaveURL(/amazon\.in/);
  11  |   const searchBox = page.locator('input[type="text"]').first();
> 12  |   await expect(searchBox).toBeVisible({ timeout: 10000 });
      |                           ^ Error: expect(locator).toBeVisible() failed
  13  |   console.log('✓ Amazon homepage loaded successfully');
  14  | 
  15  |   // Step 2: Search for iPhone
  16  |   console.log('Step 2: Searching for iPhone...');
  17  |   await searchBox.fill('iPhone');
  18  |   await page.keyboard.press('Enter');
  19  |   
  20  |   // Wait for search results to load
  21  |   await page.waitForTimeout(3000);
  22  |   
  23  |   // Wait for either URL to change or results to appear
  24  |   await page.waitForFunction(() => {
  25  |     return document.location.href.includes('k=iPhone') || 
  26  |            document.body.innerText.includes('results for');
  27  |   }, { timeout: 15000 });
  28  |   
  29  |   console.log('✓ iPhone search completed and results displayed');
  30  | 
  31  |   // Step 3: Apply Black color filter - Try to find and click it
  32  |   console.log('Step 3: Applying Black color filter...');
  33  |   
  34  |   // Scroll down to find filters
  35  |   await page.evaluate(() => window.scrollBy(0, 500));
  36  |   await page.waitForTimeout(2000);
  37  |   
  38  |   // Try different selectors for the color filter
  39  |   const colorFilters = [
  40  |     { locator: 'li:has-text("Black")', type: 'list' },
  41  |     { locator: 'a:has-text("Black"):not([href*="dp"])', type: 'link' },
  42  |     { locator: 'span:has-text("Black")', type: 'span' },
  43  |     { locator: 'div:has-text("Black")', type: 'div' },
  44  |   ];
  45  |   
  46  |   let filterApplied = false;
  47  |   for (const filter of colorFilters) {
  48  |     try {
  49  |       const element = page.locator(filter.locator).first();
  50  |       const isVisible = await element.isVisible({ timeout: 3000 }).catch(() => false);
  51  |       
  52  |       if (isVisible && !filterApplied) {
  53  |         console.log(`Trying ${filter.type} filter...`);
  54  |         await element.scrollIntoViewIfNeeded();
  55  |         await element.click();
  56  |         await page.waitForTimeout(2000);
  57  |         
  58  |         // Verify filter was applied by checking URL or page content
  59  |         const pageText = await page.innerText().catch(() => '');
  60  |         const currentUrl = page.url();
  61  |         
  62  |         if (currentUrl.includes('Black') || pageText.includes('Black')) {
  63  |           console.log('✓ Black colour filter applied successfully');
  64  |           filterApplied = true;
  65  |           break;
  66  |         }
  67  |       }
  68  |     } catch (e) {
  69  |       console.log(`  ${filter.type} method failed, trying next...`);
  70  |     }
  71  |   }
  72  |   
  73  |   if (!filterApplied) {
  74  |     console.log('⚠ Could not apply filter via UI, trying direct URL...');
  75  |     // Direct navigation to black iPhone search
  76  |     await page.goto('https://www.amazon.in/s?k=iPhone+Black');
  77  |     await page.waitForTimeout(3000);
  78  |     filterApplied = true;
  79  |   }
  80  | 
  81  |   // Step 4: Wait for filtered results and verify
  82  |   console.log('Step 4: Waiting for filtered results...');
  83  |   await page.waitForTimeout(2000);
  84  |   
  85  |   // Try multiple selectors for product titles
  86  |   const titleSelectors = [
  87  |     'h2 a span',
  88  |     '.a-text-normal span',
  89  |     '.a-row a span',
  90  |     '[data-cy="title"] span',
  91  |   ];
  92  |   
  93  |   let titlesFound = false;
  94  |   for (const selector of titleSelectors) {
  95  |     const elements = page.locator(selector);
  96  |     const count = await elements.count();
  97  |     
  98  |     if (count > 0) {
  99  |       console.log(`✓ Found products using: ${selector}`);
  100 |       titlesFound = true;
  101 |       
  102 |       // Verify at least one product title contains "Black"
  103 |       let blackFound = false;
  104 |       for (let i = 0; i < Math.min(count, 5); i++) {
  105 |         const title = await elements.nth(i).textContent().catch(() => '');
  106 |         if (title.toLowerCase().includes('black')) {
  107 |           blackFound = true;
  108 |           console.log(`  Product ${i + 1} is BLACK: "${title}"`);
  109 |           break;
  110 |         }
  111 |       }
  112 |       
```
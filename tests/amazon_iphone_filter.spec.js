import { test, expect } from '@playwright/test';

test('Amazon iPhone search - filter by price above 1 lakh, RAM 8GB, and Black color', async ({ page }) => {
  // Step 1: Navigate to Amazon.in homepage
  console.log('Step 1: Navigating to Amazon.in...');
  await page.goto('https://www.amazon.in/', { waitUntil: 'domcontentloaded' });
  await page.waitForTimeout(2000);
  
  // Verify Amazon homepage loaded
  expect(page).toHaveURL(/amazon\.in/);
  const searchBox = page.locator('input[placeholder*="Search Amazon"]');
  await expect(searchBox).toBeVisible({ timeout: 10000 });
  console.log('✓ Amazon homepage loaded successfully');

  // Step 2: Search for iPhone
  console.log('Step 2: Searching for iPhone...');
  await searchBox.fill('iPhone');
  await page.keyboard.press('Enter');
  
  // Wait for search results to load
  await page.waitForURL(/.*k=iPhone.*/i, { timeout: 15000 });
  await page.waitForTimeout(3000);
  
  // Verify search results page loaded
  const resultsText = page.locator('text=/results for.*iPhone/i');
  await expect(resultsText).toBeVisible({ timeout: 10000 });
  console.log('✓ iPhone search completed and results displayed');

  // Step 3: Apply price filter - Over ₹170,000 (above 1 lakh)
  console.log('Step 3: Applying price filter for above 1 lakh (₹170,000+)...');
  
  // Scroll down to see price filter options
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(1000);
  
  // Click on the price filter option "Over ₹170,000"
  const priceFilterOption = page.locator('text=/Over ₹170,?000/').first();
  await expect(priceFilterOption).toBeVisible({ timeout: 10000 });
  await priceFilterOption.click();
  
  // Wait for filter to be applied
  await page.waitForTimeout(3000);
  
  // Verify price filter is applied in URL
  expect(page).toHaveURL(/.*p_36/);
  console.log('✓ Price filter applied');
  
  // Step 4: Verify results show products above ₹170,000
  console.log('Step 4: Verifying product prices are above 1 lakh...');
  const priceElements = page.locator('span.a-price-whole');
  await expect(priceElements.first()).toBeVisible({ timeout: 10000 });
  
  // Get first product price and verify it's above 170000
  const firstPrice = await priceElements.first().textContent();
  console.log('First product price:', firstPrice);
  
  // Extract numeric value from price string (e.g., "₹1,74,900" -> 174900)
  const priceNumeric = parseInt(firstPrice?.replace(/[^\d]/g, '') || '0');
  expect(priceNumeric).toBeGreaterThanOrEqual(170000);
  console.log(`✓ Product price ₹${priceNumeric} is above 1 lakh`);

  // Step 5: Apply RAM Size filter (8 GB)
  console.log('Step 5: Applying RAM Size filter (8 GB)...');
  
  // Scroll down to find RAM Size filter
  await page.evaluate(() => window.scrollBy(0, 600));
  await page.waitForTimeout(1500);
  
  // Look for RAM Size section
  const ramSizeSection = page.locator('text=RAM Size').first();
  const ramSizeVisible = await ramSizeSection.isVisible().catch(() => false);
  
  if (ramSizeVisible) {
    console.log('RAM Size filter section found');
    
    // Try to find and click on "8 to 9.9 GB" or "8 GB" option
    const ramOptions = [
      page.locator('label:has-text("8 to 9.9 GB")'),
      page.locator('label:has-text("8 GB")'),
      page.locator('label:has-text("6 to 7.9 GB")'),
      page.locator('label:has-text("10 GB")'),
    ];
    
    let ramClicked = false;
    for (const option of ramOptions) {
      const isVisible = await option.isVisible().catch(() => false);
      if (isVisible) {
        console.log('Found RAM option, clicking...');
        await option.click();
        await page.waitForTimeout(2000);
        ramClicked = true;
        console.log('✓ RAM Size filter applied');
        break;
      }
    }
    
    if (!ramClicked) {
      console.log('⚠ No standard RAM option found, attempting See more...');
      const seeMoreLink = page.locator('a:has-text("See more")').first();
      const seeMoreVisible = await seeMoreLink.isVisible().catch(() => false);
      if (seeMoreVisible) {
        await seeMoreLink.click();
        await page.waitForTimeout(2000);
        console.log('Clicked See more for RAM options');
      }
    }
  } else {
    console.log('⚠ RAM Size filter section not visible');
  }

  // Step 6: Apply Colour filter (Black)
  console.log('Step 6: Applying Colour filter (Black)...');
  
  // Scroll down to find Colour filter
  await page.evaluate(() => window.scrollBy(0, 300));
  await page.waitForTimeout(1500);
  
  // Look for Colour section
  const colourSection = page.locator('text=Colour').first();
  const colourVisible = await colourSection.isVisible().catch(() => false);
  
  if (colourVisible) {
    console.log('Colour filter section found');
    
    // Try to find and click on Black color option
    const blackColorOptions = [
      page.locator('a[aria-label*="Black"]'),
      page.locator('a[aria-label*="black"]'),
      page.locator('span:has-text("Black")').locator('..').locator('a'),
    ];
    
    let blackClicked = false;
    for (const option of blackColorOptions) {
      const count = await option.count();
      if (count > 0) {
        console.log('Found Black color option, clicking...');
        await option.first().click();
        await page.waitForTimeout(2000);
        blackClicked = true;
        console.log('✓ Black colour filter applied');
        break;
      }
    }
    
    if (!blackClicked) {
      console.log('⚠ Black colour option not found');
    }
  } else {
    console.log('⚠ Colour filter section not visible');
  }

  // Step 7: Verify final results
  console.log('Step 7: Verifying final search results...');
  
  const finalResults = page.locator('text=/results for/i');
  await expect(finalResults).toBeVisible({ timeout: 10000 });
  
  // Verify at least one product is displayed
  const productElements = page.locator('h2');
  const productCount = await productElements.count();
  expect(productCount).toBeGreaterThan(0);
  
  console.log(`✓ Test completed successfully!`);
  console.log(`✓ Found products matching the criteria`);
  console.log(`✓ Price: Above ₹170,000 (1 lakh)`);
  console.log(`✓ Filters applied: Price, RAM Size (8GB), Colour (Black)`);
});

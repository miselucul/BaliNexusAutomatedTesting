import { test, expect } from '@playwright/test';

const baseurl = 'https://staging.balinexus.com';
test.describe.configure({mode: 'serial'});

test('TC-NAV-01: All top navigation links route to correct pages', async ({ page }) => {
  await page.goto(`${baseurl}/`);

  // 1. Click 'Buy' in navbar and validate content
  await page.getByRole('link', { name: 'Buy' }).first().click();
  await expect(page.getByRole('heading', { name: 'Select property locations' })).toBeVisible();

  // 2. Return to homepage and click 'Special Deals'
  await page.goto(`${baseurl}/`);
  await page.getByRole('link', { name: 'Special Deals' }).first().click();
  await expect(page.getByRole('heading', { name: 'High-value opportunity in' })).toBeVisible();

  // 3. Return to homepage and click 'Sell'
  await page.goto(`${baseurl}/`);
  await page.getByRole('link', { name: 'Sell' }).first().click();
  await expect(page.getByRole('paragraph').filter({ hasText: /^Sell$/ })).toBeVisible();

  // 4. Return to homepage and click 'Meet the Team'
  await page.goto(`${baseurl}/`);
  await page.locator('a').filter({ hasText: 'Meet the TeamTeam' }).click();
  await expect(page.getByRole('heading', { name: 'Meet the Bali Nexus Team' })).toBeVisible();

  // 5. Return to homepage and click 'About Us'
  await page.goto(`${baseurl}/`);
  await page.getByRole('link', { name: 'About Us' }).first().click();
  await expect(page.getByRole('paragraph').filter({ hasText: 'About Us' })).toBeVisible();
});

test('TC-NAV-02: Bali Nexus logo routes back to homepage', async ({ page }) => {
  // 1. Navigate to /about-us
  await page.goto(`${baseurl}/about-us`);
  await expect(page.getByRole('paragraph').filter({ hasText: 'About Us' })).toBeVisible();

  // 2. Click the Bali Nexus logo in the top-left
  await page.getByRole('link', { name: 'Logo png' }).click();

  // 3. Verify user is redirected to homepage
  await expect(page.getByRole('textbox', { name: 'Find your dream home, search' })).toBeVisible();
});

test('TC-NAV-03: Footer links navigate correctly and phone number is clickable', async ({ page }) => {
  await page.goto(`${baseurl}/`);
  await page.locator('footer').scrollIntoViewIfNeeded();

  const footer = page.getByRole('contentinfo');

  // Quick links route to correct pages
  const quickLinks = [
    { name: 'Buy', expected: page.getByRole('heading', { name: 'Select property locations' }) },
    { name: 'Special Deals', expected: page.getByRole('heading', { name: 'High-value opportunity in' }) },
    { name: 'Sell', expected: page.getByRole('paragraph').filter({ hasText: /^Sell$/ }) },
    { name: 'Meet the Team', expected: page.getByRole('heading', { name: 'Meet the Bali Nexus Team' }) },
    { name: 'About Us', expected: page.getByRole('paragraph').filter({ hasText: 'About Us' }) }
  ];

  for (const link of quickLinks) {
    await footer.getByRole('link', { name: link.name }).click();
    await expect(link.expected).toBeVisible();
    await page.goto(`${baseurl}/`);
    await page.locator('footer').scrollIntoViewIfNeeded();
  }

  // Legal links navigate correctly
  await footer.getByRole('link', { name: 'Privacy Policy' }).click();
  await expect(page).toHaveURL(/privacy/);
  await page.goBack();
  await page.locator('footer').scrollIntoViewIfNeeded();

  await footer.getByRole('link', { name: 'Terms of Service' }).click();
  await expect(page).toHaveURL(/terms/);

  // Phone number is clickable
  await page.goto(`${baseurl}/`);
  await page.locator('footer').scrollIntoViewIfNeeded();
  
  const phoneLink = footer.getByRole('link', { name: '+62 815 4511 1106' });
  await expect(phoneLink).toHaveAttribute('href', /wa\.me/);

  // Social Media Links - Verify correct URLs
  const socialLinks = [
    { name: 'instagram', expectedUrl: 'https://www.instagram.com/balinexus/' },
    { name: 'facebook', expectedUrl: 'https://www.facebook.com/profile.php?id=61573469078385' },
    { name: 'linkedin', expectedUrl: 'https://www.linkedin.com/company/bali-nexus-investment-partners/' },
    { name: 'youtube', expectedUrl: 'http://www.youtube.com/@BaliNexus' },
    { name: 'medium', expectedUrl: 'https://medium.com/@BaliNexus' }
  ];

  for (const social of socialLinks) {
    await expect(footer.getByRole('link', { name: social.name })).toHaveAttribute('href', social.expectedUrl);
  }

  // Check Back to top button works
  await page.getByRole('button', { name: 'Back to top' }).click();
  await expect(page.getByRole('textbox', { name: 'Find your dream home, search' })).toBeVisible();
});


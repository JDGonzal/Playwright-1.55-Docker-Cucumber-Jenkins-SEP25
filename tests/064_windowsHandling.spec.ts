import { expect, test } from '@playwright/test';

test('Single Tab Handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');
  const [newTab]= await Promise.all([
    page.waitForEvent('popup'),
    page.click('button:has-text("click")')
  ]);
  await newTab.waitForLoadState();
  await newTab.locator('.DocSearch-Button-Placeholder').click();
  await newTab.locator('#docsearch-input').fill('Locator strategies');
  // await newTab.waitForTimeout(2000);
  await expect(
    newTab.getByRole('link', { name: 'Locator strategies', exact: true })
  ).toBeVisible();
  
  await page.close();
});

test('Single Window Handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');
  await page.locator('.analystic[href="#Seperate"]').click();
  const [newWindow]= await Promise.all([
    page.waitForEvent('popup'),
    page.click('button[onclick="newwindow()"]')
  ]);
  await newWindow.waitForLoadState();
  await newWindow.locator('.DocSearch-Button-Placeholder').click();
  await newWindow.locator('#docsearch-input').fill('Locator strategies');
  // await newWindow.waitForTimeout(2000);
  await expect(
    newWindow.getByRole('link', { name: 'Locator strategies', exact: true })
  ).toBeVisible();

  await page.close();
});

test('Multiple Tab Handling', async ({ page }) => {
  await page.goto('https://demo.automationtesting.in/Windows.html');
  await page.locator('.analystic[href="#Multiple"]').click();
    const [multipleTabs]= await Promise.all([
    page.waitForEvent('popup'),
    page.click("button[onclick='multiwindow()']")
  ]);
  await multipleTabs.waitForLoadState();
  const pages = multipleTabs.context().pages();
  // await multipleTabs.waitForTimeout(2000);
  await expect(pages.length).toBe(3);

  await pages[1]?.locator('#email').fill('test@example.com');

  await pages[2]?.locator('.DocSearch-Button-Placeholder').click();
  await pages[2]?.locator('#docsearch-input').fill('Locator strategies');

  await page.close();
});

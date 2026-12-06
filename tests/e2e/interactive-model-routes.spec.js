import { expect, test } from '@playwright/test';

test('model selection keeps direct URLs and browser history in sync', async ({ page }) => {
  await page.goto('/#/interactive-models');

  const modelCard = page
    .locator('article')
    .filter({ hasText: 'Amphioxus complete anatomy' });
  await modelCard.getByRole('button', { name: 'Explore model' }).click();

  await expect(page).toHaveURL(/#\/interactive-models\/amphioxus-anatomy$/);
  await expect(page.getByRole('heading', { name: 'Amphioxus complete anatomy' })).toBeVisible();

  await page.goBack();
  await expect(page).toHaveURL(/#\/interactive-models$/);
  await expect(modelCard.getByRole('button', { name: 'Explore model' })).toBeVisible();

  await page.goForward();
  await expect(page).toHaveURL(/#\/interactive-models\/amphioxus-anatomy$/);
  await expect(page.getByRole('button', { name: 'Back to model library' })).toBeVisible();
});

test('a direct model URL opens the selected model and returns to the library', async ({ page }) => {
  await page.goto('/#/interactive-models/amphioxus-anatomy');

  await expect(page.getByRole('heading', { name: 'Amphioxus complete anatomy' })).toBeVisible();
  await page.getByRole('button', { name: 'Back to model library' }).click();

  await expect(page).toHaveURL(/#\/interactive-models$/);
  await expect(page.getByRole('button', { name: 'Explore model' }).first()).toBeVisible();
});

test('cross-section choices switch between available figures and explicit pending states', async ({ page }) => {
  await page.goto('/#/interactive-models/amphioxus-cross-section');

  await page.getByRole('button', { name: 'Anterior body region' }).click();
  await expect(page.getByRole('status')).toContainText('Section image pending');

  await page.getByRole('button', { name: 'Pharyngeal region' }).click();
  await expect(page.getByRole('status')).toHaveCount(0);
  await expect(page.getByRole('img', { name: 'Pharyngeal region position on a schematic body axis' })).toBeVisible();
  await expect(page.getByRole('img', { name: /Pharyngeal Cross-Section/ })).toBeVisible();
});

test('pathway controls update the displayed process step', async ({ page }) => {
  await page.goto('/#/interactive-models/avian-respiration');

  await expect(page.getByRole('img', { name: 'First inhalation conceptual flow model' })).toBeVisible();
  await page.getByRole('button', { name: 'Step forward' }).click();
  await expect(page.getByRole('img', { name: 'First exhalation conceptual flow model' })).toBeVisible();
});

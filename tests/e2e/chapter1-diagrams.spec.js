import { expect, test } from '@playwright/test';

test('the Origin of Chordates topic displays the supplied body-plan image', async ({ page }) => {
  await page.goto('/#/unit-1/u1-origin');

  const bodyPlanImage = page.getByRole('img', { name: 'Generalized Chordate Body Plan' });
  await expect(bodyPlanImage).toBeVisible();
  await expect.poll(() => bodyPlanImage.evaluate((image) => image.naturalWidth)).toBeGreaterThan(0);
});

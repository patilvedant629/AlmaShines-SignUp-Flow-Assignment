import { test, expect } from '@playwright/test';

test('User can login', async ({ page }) => {

    await page.goto('/dtc/account');

   await page.locator('#email').fill('vedantpatilvp629');

   await page.locator('#emailBtn').click();

   await expect(
    page.getByText('Please enter a valid E-mail Address')
).toBeVisible();

await page.locator('#email').clear();

const email = 'vedantpatilvp629@gmail.com';

await page.locator('#email').fill(email);

 await page.locator('#emailBtn').click();

 await expect(page.getByText('Sign Up')).toBeVisible();

 await page.getByRole('button', { name: 'Sign Up' }).click();

 await expect(
    page.getByLabel('E-mail*')
).toHaveValue(email);

 await page.locator('#fname').fill("Vedant");
 await page.locator('#lname').fill("Patil");

 await page.locator('#password').fill("Patil");

 await page.locator('#password').click();
await page.keyboard.press('Control+A');
await page.keyboard.press('Backspace');

 await expect.soft(
    page.getByText('Min. 8 characters are required')
).toBeVisible();

 await page.locator('#password').fill("Patil123");
 await page.locator('#re-password').fill("Patil123");

  await page.getByRole('button', { name: 'Sign Up' }).click();

  await expect(
    page.getByText('Verify OTP')
).toBeVisible();

await page.locator('[name="otp_input"]').click();

await page.locator('[name="otp_input"]').fill('123456');

await page.getByRole('button', { name: 'Verify' }).click();

await expect(
    page.getByText('Invalid Code')
).toBeVisible();

await page.getByRole('button', { name: 'OK' }).click();

const otpValues = [
  '123456',
  '654321',
  '111111',
  '000000'
];

for (const otp of otpValues) {
  await page.locator('[name="otp_input"]').fill(otp);

  await page.getByRole('button', { name: 'Verify' }).click();

  await expect(
    page.getByText('Invalid Code')
  ).toBeVisible();

  await page.getByRole('button', { name: 'OK' }).click();
  
}

});
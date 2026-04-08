import { test, expect } from '@playwright/test';

test.describe('Login form E2E tests', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/login');
    })

    test('has correct URL', async ({ page }) => {
        await expect(page).toHaveURL('http://localhost:5173/login');

    });

    test('has heading', async ({ page }) => {
        await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
    });
});


import { test, expect } from '@playwright/test';

test.describe('To-Do Complex Filtering E2E Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:5173');
  });

  test('filters tasks dynamically when combining search query and priority checkboxes', async ({ page }) => {
    // 1. Enter Search Query
    const searchInput = page.locator('input[placeholder*="Search"]');
    await searchInput.fill('bug');

    // 2. Select 'urgent' Priority Checkbox
    const urgentCheckbox = page.locator('label:has-text("urgent") input');
    await urgentCheckbox.check();

    // 3. Assert correct card is displayed in UI
    const todoCards = page.locator('[data-testid="todo-card"]');
    await expect(todoCards).toHaveCount(1);
    await expect(todoCards.first()).toContainText('Fix critical authentication bypass bug');
  });

  test('clears all active filters when clicking Clear Filters button', async ({ page }) => {
    // Apply filters
    await page.locator('input[placeholder*="Search"]').fill('NonExistentTask123');
    await expect(page.locator('[data-testid="todo-card"]')).toHaveCount(0);

    // Click Reset
    await page.click('button:has-text("Reset Filters")');

    // Assert dataset re-renders fully
    const todoCards = page.locator('[data-testid="todo-card"]');
    expect(await todoCards.count()).toBeGreaterThan(0);
  });
});
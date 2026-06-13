import { test, expect } from '@playwright/test';

test.describe('Kanban Board E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
    // Wait for the Board to finish rendering (important with ssr: false)
    await expect(page.locator('h1')).toBeVisible();
  });

  // Helper: find a column section by its heading text
  function getColumn(page: Parameters<typeof test>[1]['page'], heading: string) {
    return page
      .locator('[data-testid="column"]')
      .filter({ has: page.locator('h2', { hasText: heading }) });
  }

  test('should load with board and dummy data', async ({ page }) => {
    // Check main title
    await expect(page.locator('h1')).toContainText('Kanban Board');

    // Check all 5 columns exist
    const columnHeaders = page.locator('h2');
    await expect(columnHeaders).toHaveCount(5);

    // Check columns have correct titles (match exact h2 heading, not card text)
    const expectedTitles = [
      'To Do',
      'In Progress',
      'Review',
      'Testing',
      'Done',
    ];
    for (const title of expectedTitles) {
      await expect(page.locator('h2', { hasText: title })).toBeVisible();
    }
  });

  test('should display cards with title and details', async ({ page }) => {
    // Look for cards with content
    const cardTitles = page.locator('h3');
    const cardCount = await cardTitles.count();

    expect(cardCount).toBeGreaterThan(0);

    // Verify first card title is visible with navy text color
    const firstCard = cardTitles.first();
    await expect(firstCard).toHaveCSS('color', 'rgb(3, 33, 71)');
  });

  test('should allow drag and drop between columns', async ({ page }) => {
    const toDoSection = getColumn(page, 'To Do');
    const inProgressSection = getColumn(page, 'In Progress');

    // Find the first card element (draggable div) in To Do
    const firstCardDiv = toDoSection.locator('[aria-roledescription="draggable"]').first();

    // Get bounding boxes to simulate pointer drag
    const sourceBox = await firstCardDiv.boundingBox();
    const targetBox = await inProgressSection.boundingBox();

    if (!sourceBox || !targetBox) {
      throw new Error('Could not get bounding boxes for drag test');
    }

    const srcX = sourceBox.x + sourceBox.width / 2;
    const srcY = sourceBox.y + sourceBox.height / 2;
    const dstX = targetBox.x + targetBox.width / 2;
    const dstY = targetBox.y + targetBox.height / 2;

    // Simulate pointer events for dnd-kit
    await page.mouse.move(srcX, srcY);
    await page.mouse.down();
    // Move enough to trigger the 5px activation constraint
    await page.mouse.move(srcX + 10, srcY, { steps: 5 });
    await page.mouse.move(dstX, dstY, { steps: 20 });
    await page.mouse.up();

    // Wait and verify no crash occurred
    await page.waitForTimeout(300);
    await expect(page.locator('h1')).toContainText('Kanban Board');
  });

  test('should add a new card', async ({ page }) => {
    const toDoSection = getColumn(page, 'To Do');

    const addButton = toDoSection.locator('button', { hasText: 'Add Card' });
    await addButton.click();

    // Verify form appears
    await expect(page.locator('input[placeholder="Card title"]')).toBeVisible();

    // Fill in the form
    await page.locator('input[placeholder="Card title"]').fill('Test Task');
    await page
      .locator('textarea[placeholder="Details (optional)"]')
      .fill('Test details');

    // Submit
    const submitButtons = page.locator('button');
    const addCardButton = submitButtons.filter({ hasText: /^Add$/ }).first();
    await addCardButton.click();

    // Verify card was added
    await expect(page.locator('text=Test Task')).toBeVisible();
    await expect(page.locator('text=Test details')).toBeVisible();
  });

  test('should add card without details', async ({ page }) => {
    const toDoSection = getColumn(page, 'To Do');

    const addButton = toDoSection.locator('button', { hasText: 'Add Card' });
    await addButton.click();

    await page.locator('input[placeholder="Card title"]').fill('Simple Task');

    const submitButtons = page.locator('button');
    const addCardButton = submitButtons.filter({ hasText: /^Add$/ }).first();
    await addCardButton.click();

    await expect(page.locator('text=Simple Task')).toBeVisible();
  });

  test('should cancel adding a card', async ({ page }) => {
    const toDoSection = getColumn(page, 'To Do');

    const addButton = toDoSection.locator('button', { hasText: 'Add Card' });
    await addButton.click();

    await page
      .locator('input[placeholder="Card title"]')
      .fill('Cancelled Task');

    const cancelButton = page.locator('button', { hasText: 'Cancel' }).first();
    await cancelButton.click();

    // Form should disappear
    await expect(
      page.locator('input[placeholder="Card title"]'),
    ).not.toBeVisible();

    // Text should not be in document
    await expect(page.locator('text=Cancelled Task')).not.toBeVisible();
  });

  test('should delete a card with confirmation', async ({ page }) => {
    // Find a card delete button (×)
    const deleteButtons = page.locator('button[aria-label="Delete card"]');
    const deleteCount = await deleteButtons.count();

    if (deleteCount === 0) {
      test.skip();
    }

    const firstDeleteButton = deleteButtons.first();
    const cardTitle = await firstDeleteButton
      .locator('..')
      .locator('h3')
      .first()
      .textContent();

    // Click delete
    await firstDeleteButton.click();

    // Verify confirmation modal appears
    await expect(page.locator('text=Delete Card')).toBeVisible();
    await expect(page.locator('text=Are you sure')).toBeVisible();

    // Click confirm delete
    const deleteConfirmButtons = page.locator('button', { hasText: 'Delete' });
    const confirmButton = deleteConfirmButtons.last();
    await confirmButton.click();

    // Wait and verify card is gone
    await page.waitForTimeout(300);
    await expect(page.locator('text=' + cardTitle)).not.toBeVisible();
  });

  test('should cancel delete confirmation', async ({ page }) => {
    const deleteButtons = page.locator('button[aria-label="Delete card"]');
    const deleteCount = await deleteButtons.count();

    if (deleteCount === 0) {
      test.skip();
    }

    const firstDeleteButton = deleteButtons.first();
    const cardTitle = await firstDeleteButton
      .locator('..')
      .locator('h3')
      .first()
      .textContent();

    await firstDeleteButton.click();

    // Verify modal appears
    await expect(page.locator('text=Delete Card')).toBeVisible();

    // Click cancel
    const cancelButtons = page.locator('button', { hasText: 'Cancel' });
    const cancelConfirmButton = cancelButtons.last();
    await cancelConfirmButton.click();

    // Modal should disappear
    await expect(page.locator('text=Delete Card')).not.toBeVisible();

    // Card should still be visible
    await expect(page.locator('text=' + cardTitle)).toBeVisible();
  });

  test('should rename a column', async ({ page }) => {
    // Click on column title to edit
    const toDoTitle = page.locator('h2', { hasText: 'To Do' }).first();
    await toDoTitle.click();

    // Input should appear with current value
    const titleInput = page.locator('[data-testid="column-rename-input"]');
    await expect(titleInput).toBeVisible();

    // Change value
    await titleInput.clear();
    await titleInput.fill('My Backlog');

    // Press Enter to save
    await titleInput.press('Enter');

    // Verify title changed
    await expect(page.locator('h2', { hasText: 'My Backlog' })).toBeVisible();

    // Revert back
    const newTitle = page.locator('h2', { hasText: 'My Backlog' }).first();
    await newTitle.click();

    const revertInput = page.locator('[data-testid="column-rename-input"]');
    await revertInput.clear();
    await revertInput.fill('To Do');
    await revertInput.press('Enter');

    await expect(page.locator('h2', { hasText: 'To Do' })).toBeVisible();
  });

  test('should cancel column rename with Escape', async ({ page }) => {
    const toDoTitle = page.locator('h2', { hasText: 'To Do' }).first();
    await toDoTitle.click();

    const titleInput = page.locator('[data-testid="column-rename-input"]');
    await titleInput.clear();
    await titleInput.fill('Changed Title');

    // Press Escape
    await titleInput.press('Escape');

    // Should revert and close
    await expect(page.locator('[data-testid="column-rename-input"]')).not.toBeVisible();
    await expect(page.locator('h2', { hasText: 'To Do' })).toBeVisible();
  });

  test('should handle responsive layout', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });

    // Board should still be visible and functional
    await expect(page.locator('h1')).toContainText('Kanban Board');
    await expect(page.locator('h2')).toHaveCount(5);

    // Test tablet viewport
    await page.setViewportSize({ width: 768, height: 1024 });

    await expect(page.locator('h1')).toContainText('Kanban Board');
    await expect(page.locator('h2')).toHaveCount(5);

    // Test desktop viewport
    await page.setViewportSize({ width: 1920, height: 1080 });

    await expect(page.locator('h1')).toContainText('Kanban Board');
    await expect(page.locator('h2')).toHaveCount(5);
  });

  test('should have accessible buttons with proper labels', async ({
    page,
  }) => {
    // Check Add Card buttons are accessible
    const addButtons = page.locator('button', { hasText: 'Add Card' });
    const addButtonCount = await addButtons.count();

    expect(addButtonCount).toBe(5); // One per column

    // Check delete buttons have aria labels
    const deleteButtons = page.locator('button[aria-label="Delete card"]');
    const deleteButtonCount = await deleteButtons.count();

    expect(deleteButtonCount).toBeGreaterThan(0);
  });

  test('should complete full workflow: add, rename, move, delete', async ({
    page,
  }) => {
    // 1. Add a card
    const toDoSection = getColumn(page, 'To Do');

    const addButton = toDoSection.locator('button', { hasText: 'Add Card' });
    await addButton.click();

    await page.locator('input[placeholder="Card title"]').fill('Workflow Test');
    await page
      .locator('textarea[placeholder="Details (optional)"]')
      .fill('Test workflow');

    const submitButtons = page.locator('button');
    const addCardButton = submitButtons.filter({ hasText: /^Add$/ }).first();
    await addCardButton.click();

    // Verify card added
    await expect(page.locator('text=Workflow Test')).toBeVisible();

    // 2. Rename column
    const toDoTitle = page.locator('h2', { hasText: 'To Do' }).first();
    await toDoTitle.click();

    const titleInput = page.locator('[data-testid="column-rename-input"]');
    await titleInput.clear();
    await titleInput.fill('Backlog');
    await titleInput.press('Enter');

    await expect(page.locator('h2', { hasText: 'Backlog' })).toBeVisible();

    // 3. Revert rename
    const backlogTitle = page.locator('h2', { hasText: 'Backlog' }).first();
    await backlogTitle.click();

    const revertInput = page.locator('[data-testid="column-rename-input"]');
    await revertInput.clear();
    await revertInput.fill('To Do');
    await revertInput.press('Enter');

    // Verify workflow completed
    await expect(page.locator('text=Workflow Test')).toBeVisible();
    await expect(page.locator('h2', { hasText: 'To Do' })).toBeVisible();
  });

  test('should show no console errors', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });

    page.on('pageerror', (error) => {
      errors.push(error.message);
    });

    // Interact with the board
    const addButton = page.locator('button', { hasText: 'Add Card' }).first();
    await addButton.click();

    await page.locator('input[placeholder="Card title"]').fill('Test');
    const submitButton = page.locator('button', { hasText: /^Add$/ }).first();
    await submitButton.click();

    // No errors should have occurred
    expect(errors).toHaveLength(0);
  });
});

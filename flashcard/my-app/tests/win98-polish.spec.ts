import { test, expect } from '@playwright/test';

test.describe('Windows 98 Polish Suite', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('V1: Unicode Symbols are displayed correctly', async ({ page }) => {
    const prevBtn = page.getByLabel('Previous flashcard');
    const nextBtn = page.getByLabel('Next flashcard');
    const shuffleBtn = page.getByLabel(/Shuffle deck|Shuffle is on/);
    const resetBtn = page.getByLabel('Reset to first card');

    await expect(prevBtn).toContainText('‹ Prev');
    await expect(nextBtn).toContainText('Next ›');
    await expect(shuffleBtn).toContainText('🔀 Shuffle');
    await expect(resetBtn).toContainText('↻ Reset');
  });

  test('V2: Page load animations are present (CSS check)', async ({ page }) => {
    const mainWindow = page.locator('.main-window');
    const flashcard = page.locator('.flashcard-container');
    const progress = page.locator('.progress-container');
    const controls = page.locator('.navigation-controls');

    // Check if animation property is set
    await expect(mainWindow).toHaveCSS('animation-name', 'windowAppear');
    await expect(flashcard).toHaveCSS('animation-name', 'windowAppear');
    await expect(progress).toHaveCSS('animation-name', 'windowAppear');
    await expect(controls).toHaveCSS('animation-name', 'windowAppear');

    // Check staggered delays
    await expect(flashcard).toHaveCSS('animation-delay', '0.1s');
    await expect(progress).toHaveCSS('animation-delay', '0.2s');
    await expect(controls).toHaveCSS('animation-delay', '0.3s');
  });

  test('V3: Card transitions trigger on navigation', async ({ page }) => {
    const nextBtn = page.getByLabel('Next flashcard');
    const flashcard = page.locator('.flashcard');

    // Initial state: no slide class
    await expect(flashcard).not.toHaveClass(/slide-in-right/);

    // Click next
    await nextBtn.click();

    // Should have slide-in-right class briefly
    await expect(flashcard).toHaveClass(/slide-in-right/);

    // Wait for animation to clear (300ms + buffer)
    await page.waitForTimeout(500);
    await expect(flashcard).not.toHaveClass(/slide-in-right/);

    // Click prev
    const prevBtn = page.getByLabel('Previous flashcard');
    await prevBtn.click();
    await expect(flashcard).toHaveClass(/slide-in-left/);
  });

  test('V4: Noise texture is applied to the main window', async ({ page }) => {
    const mainWindow = page.locator('.main-window');
    
    // Check if it has the with-texture class
    await expect(mainWindow).toHaveClass(/with-texture/);
    
    // Check for the SVG data URI in background
    const background = await mainWindow.evaluate((el) => window.getComputedStyle(el).backgroundImage);
    expect(background).toContain('data:image/svg+xml');
    expect(background).toContain('feTurbulence');
  });

  test('Accessibility: prefers-reduced-motion respects OS settings', async ({ page }) => {
    // Set reduced motion to 'reduce'
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();

    const mainWindow = page.locator('.main-window');
    
    // In reduced motion, animation should be 'none' or not apply windowAppear
    const animation = await mainWindow.evaluate((el) => window.getComputedStyle(el).animationName);
    expect(animation === 'none' || animation === '').toBeTruthy();
  });
});

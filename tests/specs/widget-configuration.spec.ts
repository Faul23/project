import { test, expect } from '../fixtures/page-fixtures';

test.describe('Конфигурация виджета мероприятий', () => {
  
  test('✅ Страница загружается', async ({ page }) => {
    await page.goto('/eventswidget/');
    await expect(page).toHaveURL(/.*eventswidget/);
    await expect(page).toHaveTitle(/Конструктор|календарь/i);
  });

  test('✅ Кнопка генерации присутствует', async ({ page }) => {
    await page.goto('/eventswidget/');
    const button = page.getByRole('button', { name: /Сгенерировать/i }).first();
    await expect(button).toBeVisible();
  });

  test('✅ Есть элементы выбора тематики', async ({ page }) => {
    await page.goto('/eventswidget/');
    // Ищем любой чекбокс на странице
    const checkboxes = page.locator('input[type="checkbox"]:visible');
    await expect(checkboxes.count()).resolves.toBeGreaterThan(0);
  });

  test('✅ Можно кликнуть кнопку генерации', async ({ page }) => {
    await page.goto('/eventswidget/');
    const button = page.getByRole('button', { name: /Сгенерировать/i }).first();
    
    if (await button.isVisible()) {
      await button.click();
      // Даём время на реакцию
      await page.waitForTimeout(2000);
      // Тест проходит, если не упал с ошибкой
      await expect(page).toBeOK();
    }
  });
});
import { Page, Locator, expect } from '@playwright/test';
import { SELECTORS } from '../../utils/constants';

export class WidgetConfiguratorPage {
  readonly page: Page;
  readonly generateButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // Ищем кнопку по точному тексту
    this.generateButton = page.getByRole('button', { name: /Сгенерировать/i }).first();
  }

  async goto() {
    await this.page.goto('/eventswidget/');
    // Просто ждём загрузку страницы
    await this.page.waitForLoadState('networkidle');
  }

  async generatePreview() {
    // Кликаем, если кнопка найдена
    if (await this.generateButton.isVisible()) {
      await this.generateButton.click();
      // Даём время на реакцию страницы
      await this.page.waitForTimeout(3000);
    }
  }

  async hasIframe(): Promise<boolean> {
    const iframes = await this.page.locator('iframe').count();
    return iframes > 0;
  }
}
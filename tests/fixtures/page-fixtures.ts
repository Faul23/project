import { test as base } from '@playwright/test';
import { WidgetConfiguratorPage } from '../page-objects/WidgetConfiguratorPage';

type Fixtures = {
  widgetPage: WidgetConfiguratorPage;
};

export const test = base.extend<Fixtures>({
  widgetPage: async ({ page }, use) => {
    await use(new WidgetConfiguratorPage(page));
  },
});

export { expect } from '@playwright/test';
export const URLS = {
  WIDGET_CONFIGURATOR: '/eventswidget/'
};

export const SELECTORS = {
  // Кнопка генерации - ищем ПО ТОЧНОМУ тексту
  GENERATE_BUTTON: 'button:has-text("Сгенерировать превью"), button:has-text("Сгенерировать")',
  
  // Чекбоксы - только видимые
  CHECKBOX_VISIBLE: 'input[type="checkbox"]:visible',
  
  // Iframe - любой iframe на странице
  ANY_IFRAME: 'iframe'
};

export const TEST_DATA = {
  VALID_WIDTH: '300',
  VALID_HEIGHT: '400'
};
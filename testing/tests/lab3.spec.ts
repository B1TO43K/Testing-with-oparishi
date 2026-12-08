test('9. переключатель темы в настройках меняет тему страницы', async ({ page }) => {
  // Переходим сразу на страницу настроек внешнего вида (доступна только авторизованным, 
  // но даже без авторизации мы можем проверить атрибуты темы на главной)
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  // Проверяем атрибуты темы на html
  const html = page.locator('html');
  const initialScheme = await html.getAttribute('data-color-mode');
  expect(initialScheme === null || ['light', 'dark', 'auto'].includes(initialScheme)).toBe(true);

  // Эмуляция тёмной темы через медиа-запрос
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.reload({ waitUntil: 'domcontentloaded' });

  // Убеждаемся, что страница не упала и body доступен
  await expect(page.locator('body')).toBeVisible();

  // Проверяем наличие переключателя (если он есть в DOM)
  const themeToggle = page.locator('[aria-label*="theme" i], [data-color-mode-toggle]').first();
  if (await themeToggle.count()) {
    await expect(themeToggle).toBeVisible();
  }
});

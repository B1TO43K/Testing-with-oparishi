import { test, expect } from '../../pages/fixtures';

test('Форма показывает логин и скрывает символы пароля', async ({login}) => {
  await expect(login.username).toBeVisible();
  await expect(login.password).toBeVisible();
  await expect(login.password).toHaveAttribute('type','password');
});
test('Кнопка входа доступна', async ({login}) => {
  await expect(login.submit).toBeVisible();
  await expect(login.submit).toBeEnabled();
});
test('Ссылка восстановления пароля ведёт на password_reset', async ({login}) => {
  const reset = login.page.getByRole('link',{name:/forgot password/i});
  await expect(reset).toBeVisible();
  await expect(reset).toHaveAttribute('href','/password_reset');
});

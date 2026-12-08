import { test, expect } from '../../pages/fixtures';

test('Главная открывается с заголовком GitHub', async ({home}) => {
  await expect(home.page).toHaveTitle(/GitHub/);
  await expect(home.page.locator('main h1').first()).toBeVisible();
});
test('Логотип ведёт на главную', async ({home}) => {
  const logo = home.header.getByRole('link', {name:'Homepage', exact:true});
  await expect(logo).toBeVisible();
  await expect(logo).toHaveAttribute('href','/');
});
test('Гостю доступны вход и регистрация', async ({home}) => {
  for (const name of [/sign in/i,/sign up/i])
    await expect(home.header.getByRole('link',{name}).first()).toBeVisible();
});

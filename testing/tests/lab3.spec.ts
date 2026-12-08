import { test, expect } from '@playwright/test';
import { GitHubPage, LoginPage } from '../../pages/github';

test('В шапке доступны тарифы, вход и регистрация', async ({page}) => {
  const home = new GitHubPage(page);
  await home.open();
  for (const name of [/pricing/i, /sign in/i, /sign up/i])
    await expect(home.header.getByRole('link', {name}).first()).toBeVisible();
});

test('Форма входа содержит логин, пароль и кнопку входа', async ({page}) => {
  const login = new LoginPage(page);
  await login.visit();
  await expect(login.username).toBeVisible();
  await expect(login.password).toHaveAttribute('type','password');
  await expect(login.password).toBeVisible();
  await expect(login.submit).toBeEnabled();
});

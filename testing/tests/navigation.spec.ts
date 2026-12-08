import { test, expect } from '../../pages/fixtures';

for (const name of ['Products','Resources']) {
  test('Меню ' + name + ' раскрывается', async ({home}) => {
    const button = home.header.getByRole('button',{name,exact:true});
    await home.page.waitForLoadState('load');
    await button.press('Enter');
    await expect(button).toHaveAttribute('aria-expanded','true');
  });
}
test('Ссылка Pricing ведёт к тарифам', async ({home}) => {
  const pricing = home.header.getByRole('link',{name:/pricing/i}).first();
  await expect(pricing).toBeVisible();
  await expect(pricing).toHaveAttribute('href',/\/pricing\/?$/);
});
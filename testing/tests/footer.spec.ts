import { test, expect } from '../../pages/fixtures';

test('Terms ведёт на условия GitHub', async ({home}) => {
  const terms = home.footer.getByRole('link',{name:/^terms$/i});
  await expect(terms).toBeVisible();
  await expect(terms).toHaveAttribute('href',/github-terms-of-service/);
});
test('Privacy ведёт на политику конфиденциальности', async ({home}) => {
  const privacy = home.footer.getByRole('link',{name:/^privacy$/i});
  await expect(privacy).toBeVisible();
  await expect(privacy).toHaveAttribute('href',/privacy-statement/);
});
test('В подвале есть ссылки на LinkedIn и YouTube GitHub', async ({home}) => {
  for (const url of ['https://www.linkedin.com/company/github','https://www.youtube.com/github'])
    await expect(home.footer.locator('a[href="' + url + '"]')).toBeVisible();
});

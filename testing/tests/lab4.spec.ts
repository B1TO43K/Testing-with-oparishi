import { test, expect } from '@playwright/test';
import { GitHubPage } from '../../pages/github';
import { queries } from '../../data/search';

for (const {query, repo} of queries) {
  test('Поиск «' + query + '» находит ' + repo, async ({page}) => {
    const github = new GitHubPage(page);
    await github.search(query);
    await expect(github.result(repo)).toBeVisible();
  });
}

test('В подвале есть ссылки Terms и Privacy', async ({page}) => {
  const home = new GitHubPage(page);
  await home.open();
  for (const name of [/^Terms/i, /^Privacy/i])
    await expect(home.footer.getByRole('link', {name}).first()).toBeVisible();
});

test('На странице About есть заголовок и сведения о GitHub', async ({page}) => {
  await new GitHubPage(page).open('/about');
  await expect(page.locator('h1').first()).toBeVisible();
  await expect(page.locator('body')).toContainText(/GitHub/i);
});

test('На главной доступны основное содержимое и переход к нему', async ({page}) => {
  await new GitHubPage(page).open();
  await expect(page.getByRole('main').first()).toBeVisible();
  await expect(page.getByRole('link', {name:/skip to content/i}).first()).toHaveAttribute('href', /^#.+/);
});

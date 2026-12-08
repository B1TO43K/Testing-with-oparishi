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

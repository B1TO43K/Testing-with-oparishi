import { test as base } from '@playwright/test';
import { GitHubPage, LoginPage } from './github';

export const test = base.extend<{ home: GitHubPage; login: LoginPage; repo: GitHubPage }>({
  home: async ({page}, use) => {
    const home = new GitHubPage(page);
    await home.open();
    await use(home);
  },
  login: async ({page}, use) => {
    const login = new LoginPage(page);
    await login.visit();
    await use(login);
  },
  repo: async ({page}, use) => {
    const repo = new GitHubPage(page);
    await repo.open('/microsoft/playwright');
    await use(repo);
  }
});
export { expect } from '@playwright/test';

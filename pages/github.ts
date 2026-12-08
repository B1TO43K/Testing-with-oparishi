import { Page, expect } from '@playwright/test';

export class GitHubPage {
  constructor(readonly page: Page) {}
  get header() { return this.page.locator('header').first(); }
  get footer() { return this.page.locator('footer').last(); }
  async open(path = '/') {
    const response = await this.page.goto(path, {waitUntil:'domcontentloaded'});
    expect(response?.status(), 'HTTP ' + path).toBe(200);
  }
  async search(query: string) {
    await this.open('/search?q=' + encodeURIComponent(query) + '&type=repositories');
  }
  result(repo: string) {
    return this.page.locator('a[href="/' + repo + '"]').first();
  }
}

export class LoginPage extends GitHubPage {
  get username() { return this.page.locator('#login_field'); }
  get password() { return this.page.locator('#password'); }
  get submit() { return this.page.getByRole('button', {name: /^Sign in$/i}).first(); }
  async visit() { await this.open('/login'); }
}

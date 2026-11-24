import type { Locator, Page } from '@playwright/test';

export class WebFormPage {
  readonly textInput: Locator;
  readonly textarea: Locator;
  readonly dropdown: Locator;
  readonly dropdownOptions: Locator;
  readonly checkedCheckbox: Locator;
  readonly defaultCheckbox: Locator;
  readonly checkedRadio: Locator;
  readonly defaultRadio: Locator;
  readonly disabledInput: Locator;
  readonly readonlyInput: Locator;
  readonly confirmation: Locator;
  private readonly submitButton: Locator;

  constructor(private readonly page: Page) {
    this.textInput = page.getByLabel('Text input', { exact: true });
    this.textarea = page.getByLabel('Textarea', { exact: true });
    this.dropdown = page.getByRole('combobox', { name: 'Dropdown (select)', exact: true });
    this.dropdownOptions = this.dropdown.getByRole('option');
    this.checkedCheckbox = page.getByRole('checkbox', { name: 'Checked checkbox', exact: true });
    this.defaultCheckbox = page.getByRole('checkbox', { name: 'Default checkbox', exact: true });
    this.checkedRadio = page.getByRole('radio', { name: 'Checked radio', exact: true });
    this.defaultRadio = page.getByRole('radio', { name: 'Default radio', exact: true });
    this.disabledInput = page.getByLabel('Disabled input', { exact: true });
    this.readonlyInput = page.getByLabel('Readonly input', { exact: true });
    this.confirmation = page.getByRole('heading', { name: 'Form submitted', exact: true });
    this.submitButton = page.getByRole('button', { name: 'Submit', exact: true });
  }

  async open() {
    await this.page.goto('/selenium/web/web-form.html', { waitUntil: 'domcontentloaded' });
  }

  async submit() {
    await this.submitButton.click();
  }
}

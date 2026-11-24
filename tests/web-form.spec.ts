import { expect, test } from '@playwright/test';
import { WebFormPage } from '../pages/web-form.page';

test.describe('Учебная веб-форма Selenium', () => {
  let form: WebFormPage;

  test.beforeEach(async ({ page }) => {
    form = new WebFormPage(page);
    await form.open();
  });

  test('отправляет текстовые поля и выбранный пункт списка', async ({ page }) => {
    const name = 'QA & Practice';
    const message = 'Проверка отправки формы';

    await form.textInput.fill(name);
    await form.textarea.fill(message);
    await form.dropdown.selectOption({ label: 'Two' });
    await form.submit();

    await expect(form.confirmation).toBeVisible();
    const params = new URL(page.url()).searchParams;
    expect(params.get('my-text')).toBe(name);
    expect(params.get('my-textarea')).toBe(message);
    expect(params.get('my-select')).toBe('2');
  });

  test('показывает варианты списка и позволяет сменить выбор', async () => {
    const placeholder = 'Open this select menu';

    await expect(form.dropdownOptions).toHaveText([placeholder, 'One', 'Two', 'Three']);
    await expect(form.dropdown).toHaveValue(placeholder);

    await form.dropdown.selectOption({ label: 'One' });
    await expect(form.dropdown).toHaveValue('1');
    await form.dropdown.selectOption({ label: 'Three' });
    await expect(form.dropdown).toHaveValue('3');
  });

  test('позволяет снять отметку и переключить радиокнопку', async () => {
    await expect(form.checkedCheckbox).toBeChecked();
    await expect(form.defaultCheckbox).not.toBeChecked();
    await expect(form.checkedRadio).toBeChecked();
    await expect(form.defaultRadio).not.toBeChecked();

    await form.checkedCheckbox.uncheck();
    await form.defaultCheckbox.check();
    await form.defaultRadio.check();

    await expect(form.checkedCheckbox).not.toBeChecked();
    await expect(form.defaultCheckbox).toBeChecked();
    await expect(form.checkedRadio).not.toBeChecked();
    await expect(form.defaultRadio).toBeChecked();
  });

  test('отправляет поле только для чтения и пропускает отключённое поле', async ({ page }) => {
    await expect(form.disabledInput).toBeDisabled();
    await expect(form.readonlyInput).toBeEnabled();
    await expect(form.readonlyInput).not.toBeEditable();

    await form.submit();

    await expect(form.confirmation).toBeVisible();
    const params = new URL(page.url()).searchParams;
    expect(params.get('my-readonly')).toBe('Readonly input');
    expect(params.has('my-disabled')).toBe(false);
  });
});

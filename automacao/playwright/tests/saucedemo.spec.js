const { test, expect } = require('@playwright/test');

test.describe('SauceDemo - Fluxos Principais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
  });

  test('Login com sucesso', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/.*inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');
  });

  test('Login com credenciais inválidas', async ({ page }) => {
    await page.fill('#user-name', 'usuario_invalido');
    await page.fill('#password', 'senha_errada');
    await page.click('#login-button');
    await expect(page.locator('[data-test="error"]'))
      .toBeVisible();
    await expect(page.locator('[data-test="error"]'))
      .toContainText('Username and password do not match');
  });

  test('Adicionar e remover produto do carrinho', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.locator('.btn_inventory').first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    await page.locator('.btn_inventory').first().click();
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();
  });

  test('Finalizar compra com sucesso', async ({ page }) => {
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    await page.locator('.btn_inventory').first().click();
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');

    await page.fill('#first-name', 'Maria');
    await page.fill('#last-name', 'Silva');
    await page.fill('#postal-code', '01000-000');
    await page.click('[data-test="continue"]');
    await page.click('[data-test="finish"]');

    await expect(page.locator('.complete-header'))
      .toHaveText('Thank you for your order!');
  });
});
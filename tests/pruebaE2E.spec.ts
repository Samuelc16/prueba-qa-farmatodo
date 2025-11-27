import { test, expect } from '@playwright/test';

test('Flujo de compra E2E', async ({ page }) => {
  // 1. Ingresa a la pagina
  await page.goto('https://www.saucedemo.com/');

  // 2. Realiza el Login - localizadores by ID
  await page.fill('#user-name', 'standard_user');
  await page.fill('#password', 'secret_sauce');
  await page.click('#login-button');

  // 3. Localiza el producto "Sauce Labs Fleece Jacket"
  const itemContainer = page.locator('.inventory_item', { hasText: 'Sauce Labs Fleece Jacket' });

  // 4. Almacena el nombre y precio
  const nombreGuardado = await itemContainer.locator('.inventory_item_name').innerText();
  const precioGuardado = await itemContainer.locator('.inventory_item_price').innerText();
  
  console.log(`Producto seleccionado: ${nombreGuardado} | Precio: ${precioGuardado}`);

  // 5. Añade el producto al carrito
  await itemContainer.locator('button').click();

  // 6. Ir al carrito
  await page.click('.shopping_cart_link');

  // Valida y verifica que el nombre y el precio coincidan
  const cartItem = page.locator('.cart_item', { hasText: nombreGuardado });
  await expect(cartItem).toBeVisible();

  const precioEnCarrito = await cartItem.locator('.inventory_item_price').innerText();
  expect(precioEnCarrito).toBe(precioGuardado);

  console.log('Validación exitosa: El producto en el carrito coincide.');

  // 7. Completa el proceso de compra
  await page.click('#checkout');

  // Llenar formulario con los datos del usuario
  await page.fill('#first-name', 'Juan');
  await page.fill('#last-name', 'Perez');
  await page.fill('#postal-code', '12345');

  // Continua al resumen de la compra
  await page.click('#continue');

  // Finaliza la orden 
  await page.click('#finish');

  // Validación final: Confirma que la orden fue completada
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  console.log('Prueba finalizada con éxito: Orden confirmada.');
});
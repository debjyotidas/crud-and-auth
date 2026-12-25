import {test, expect} from '@playwright/test';
import {loginPageSetup} from './helpers.js';

test.beforeEach(async ({page}) => {
    await loginPageSetup(page);
});

test('login with invalid credentials', async ({page}) => {

    //enter invalid username and password
    await page.getByPlaceholder('Username').fill('invalid_user');
    await page.getByPlaceholder('Password').fill('invalid_password');

    //click on login button
    await page.getByRole('button', {id: 'login-button'}).click();

    //verify the error message
    // await expect(page.getByTestId('error')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toBeVisible();
    const error = page.locator('[data-test="error"]');
    await expect(error).toContainText('Epic sadface: Username and password do not match any user in this service')
})
test('login with  valid creds', async ({page}) =>{

    //enter valid userame and password
    await page.getByRole('textbox', {name: 'Username'}).fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');

    //click on login button
    await page.getByRole('button', {name: 'Login'}).click();

    //verify the user is logged in successfully
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    //verify the price of the Sauce Labs Bike Light and click its add to cart button
    const bikeLight = page.locator('.inventory_item').filter({hasText: 'Sauce Labs Bike Light'});
    await expect(bikeLight.locator('.inventory_item_price')).toHaveText('$9.99');
    await bikeLight.locator('[data-test="add-to-cart-sauce-labs-bike-light"]').click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText('1');

    // click on remove button and verify the cart is empty
    await bikeLight.getByRole('button', {name: 'Remove'}).click();
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
    
})
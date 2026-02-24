import {test,expect} from '@playwright/test';
test.only('Demo login Test 1', async({page})=>{
    await page.goto('https://demo.applitools.com/')
   await page.pause()
    await page.getByRole('textbox', { name: 'Enter your username' }).fill('siri');
  await page.getByRole('textbox', { name: 'Enter your password' }).fill('abcdef');
//await page.getByPlaceholder('Enter your password').fill('marthala')
  await page.getByRole('link', { name: 'Sign in' }).click();


})

test('Demo login Test 2', async({page})=>{


    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.pause()
    await page.getByRole('textbox', { name: 'Username' }).click();
 // await page.getByRole('textbox', { name: 'Username' }).click();
  await page.getByRole('textbox', { name: 'Username' }).fill('Admin');
 // await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).click();
  await page.getByRole('textbox', { name: 'Password' }).fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();
  await page.locator('span').filter({ hasText: 'manda user' }).click();
  await page.getByRole('menuitem', { name: 'Logout' }).click();
})

test ('Demo login Test 3', async({page})=>{

await page.pause()
   // await page.goto('https://admin-demo.nopcommerce.com/')
})
import{test,expect} from '@playwright/test';
test('selectors Demo',async({page})=>{
    await page.goto('https://www.saucedemo.com/')
   // await page.pause()
    await page.click('id=user-name')
    await page.locator('id=user-name').fill('siri')
    await page.locator('[id="user-name"]').fill('malli')
    await page.locator('#login-button').click()
     await page.pause()

    await page.locator('xpath=//input[@name="password"]').fill('abcd')
await page.locator('//input[@name="password"]').fill('marthala')
await page.locator('text=Login').click()
await page.locator('input:has-text("Login")').click()
});
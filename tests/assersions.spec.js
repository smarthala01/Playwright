import test, {page,expect} from '@playwright/test';

test('Assertions Demo', async({page})=>{

await page.goto('https://kitchen.applitools.com/')

await expect(page.locator('text=The Kitchen')).toHaveCount(1)
if(await page.$('text=The Kitchen')){
    await page.locator('text=The Kitchen').click()
}
// check element is visible or hidden
await expect(page.locator('text=The Kitchen')).toBeVisible()
//await expect.soft(page.locator('text=The Kitchen')).toBeHidden()
// check element is enabled or not
await expect(page.locator('text=The Kitchen')).toBeEnabled()
//await expect.soft(page.locator('text=The Kitchen')).toBeDisabled()
//check text is present or not
await expect(page.locator('text=The Kitchen')).toHaveText('The Kitchen')
//await expect.soft(page.locator('text=The Kitchen')).not.toHaveText('The Kitchen')
await page.pause()
 await expect(page.locator('text=The Kitchen')).toHaveAttribute('class','chakra-heading css-dpmy2a')
await expect(page.locator('text=The Kitchen')).toHaveClass('chakra-heading css-dpmy2a')
await expect(page).toHaveURL('https://kitchen.applitools.com/') 
await expect(page).toHaveTitle('The Kitchen')
})
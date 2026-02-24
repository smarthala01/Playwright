const {test,expect}=require('@playwright/test')
//const {hello,helloplaywright}=require('./demo/hello')
//import { hello,helloplaywright } from './demo/hello';
//console.log(hello());
//console.log(helloplaywright())

test('my frist test', async({page})=>{

await page.goto('https://google.com');
await expect(page).toHaveTitle('Google');

})
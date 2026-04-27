import test from '@playwright/test';
test("login validation test", async({page},testInfo) =>{

await test.step("Launch google", async() =>{
    await page.goto('https://www.google.com')

   await testInfo.attach("screenshot",{
        body: await page.screenshot(),
        contentType: "image/png"
    })
})
 
})

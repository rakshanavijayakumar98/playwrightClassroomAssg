import test from "@playwright/test";

test("Login",async({page})=>{
    await page.goto("https://leaftaps.com/opentaps/control/main")
    await page.locator("#username").fill("democsr") //id locator type is used here, we can use [id='username'] also
    await page.locator("#password").fill("crmsfa") //fill will clear the existing value and then enter the new value
    await page.locator(".decorativeSubmit").click() //class locator type is used here, we can use [class='decorativeSubmit'] also
    
    const title = await page.title();
    console.log('Title of the page is: ' + title);

    await page.locator(`text='CRM/SFA'`).click() //text locator type is used here, we can use text=CRM/SFA also
})
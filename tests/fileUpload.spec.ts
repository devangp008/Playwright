import test from "@playwright/test";

test("Fileupload test",async({page})=>{
    await page.goto("https://the-internet.herokuapp.com/upload");
    await page.setInputFiles("#file-upload","C:/Users/HP/Desktop/playwright.txt");
    
})


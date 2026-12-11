import test, { expect } from "@playwright/test";


//  frames
test("iframe ex", async ({page})=>{
    await page.goto("https://qaautomationlabs.com/testing/iframe.php");
    await page.frameLocator("//iframe[@src='iframe2.php']").locator("//button[@class='btn btn-danger btn-sm w-100']").click();

})



// browser alert

test("alert example", async({page})=>{

    await page.goto("https://demo.automationtesting.in/Alerts.html#google_vignette");
    
    await page.waitForTimeout(5000) ; 

    page.on('dialog',async dialog=>{ 
        expect(dialog.type()).toContain('alert')                   // confirm , prompt
        expect(dialog.message()).toContain("I am an alert box!");
        console.log("Dialog message:", dialog.message());
        
        await dialog.accept();
        //await dialog.dismiss();
    })

    const alert = await page.locator("//button[@class='btn btn-danger']")
    await page.waitForTimeout(5000); // waits 5000ms = 5 seconds
    await alert.click();
})


// developer alert

test("popp up ", async ({page})=>{
    await page.goto("https://www.flipkart.com/");
    await page.waitForTimeout(5000);
    await page.locator("//span[text()='✕']").click();
    
})



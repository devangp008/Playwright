import test from "@playwright/test";


test("Capture Scrrenshot",async({browser})=>{
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto("https://testautomationpractice.blogspot.com/#");

    await page.screenshot({path: 'screenshot/test1.png'});

    // Full Page Screenshot
    await page.screenshot({path: 'screenshot/test2.png', fullPage: true});

    //Element Screenshot
    const elemSS= page.locator("//button[text()='START']");
    await elemSS.screenshot({path: 'screenshot/elem.png'})

})

/*
 //Recording applicable for all tests

test.use({
    video: 'on'
    trace: 'on'
})

*/

test("Record_video",async({browser})=>{
    const context = await browser.newContext({
        recordVideo:{
            size:{width:1280, height:720},
            dir: 'test-results'
        }
    });

    const page = await context.newPage();

    await page.goto("https://paint.js.org/");
    // Drag A to B
     await page.mouse.move(200,200);
     await page.mouse.down(); // press left button on mouse
     await page.mouse.move(300,200);
     await page.mouse.move(300,300);
     await page.mouse.move(200,300);
     await page.mouse.move(200,200);
     await page.mouse.up(); // Release left button on mouse
     await page.waitForTimeout(7000);
     await context.close();
});
import test, { expect } from "@playwright/test";

test("tab handling", async ({page,context })=>{
    await page.goto("https://practice-automation.com/window-operations/");

    const promises  = await Promise.all([
        context.waitForEvent("page"),  // wait for new tab - kind of lisner
        page.click("//b[text()='New Tab']")
    ]);

    const newPage= promises[0];
    console.log("New Tab URL :",newPage.url());

    await newPage.getByText("Blog").hover();
    expect(newPage.locator("//span[text()='Cypress']")).toBeVisible();

    await newPage.getByAltText("AI tutorials").click({button:"right"});

    await newPage.waitForTimeout(2000);
    await newPage.close();

   //Replace Window
    //await page.click("//b[text()='New Window']");
    const promise1  = await Promise.all([
        context.waitForEvent("page"),  // wait for new tab - kind of lisner
        page.click("//b[text()='New Window']")
    ]);

    const newPage1= promise1[0];
    await newPage1.getByAltText("Git tutorials").click();

})
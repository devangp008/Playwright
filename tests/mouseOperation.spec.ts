import test, { expect } from "@playwright/test";

test("mouse operation", async ({page})=>{

    // hover oper element
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.getByText("Point Me").hover();
    expect(page.locator("//a[text()='Laptops']")).toBeVisible();

    await page.waitForTimeout(2000);
    await page.locator("//a[text()='Laptops']").click();

    
    // double click
    await page.waitForTimeout(2000);
    const dclick = await page.locator("//button[text()='Copy Text']");
    await dclick.dblclick();
    //expect(page.locator("//input[@id='field2']")).toHaveText("Hello World!");   


    // Right click
    await page.getByText("Upload Single File").click({button:"right"});

})


test("mouse drag and drop", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");

    const source = page.locator("//div[@id='draggable']");
    const destination = page.locator("//div[@id='droppable']");

    expect(destination).toContainText("Drop here")

    await source.dragTo(destination);

    // assertion of successful 

    expect(destination).toHaveText("Dropped!");   //toHaveText
    


})



 ///   copy paste code

test("Mouse Actions - paint draw",async({page})=>{
    await page.goto("https://paint.js.org/");
    // Drag A to B
     await page.mouse.move(200,200);
     await page.mouse.down(); // press left button on mouse
     await page.mouse.move(300,200);
     await page.mouse.move(300,300);
     await page.mouse.move(200,300);
     await page.mouse.move(200,200);
     await page.mouse.up(); // Release left button on mouse
});
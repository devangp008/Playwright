import test, { expect } from "@playwright/test";


test("Visibility assertion", async({page})=>{
    page.goto("http://localhost:5173/");
    const homelocator =await page.locator("//button[text()='Home']")

    // Element Assertions
    await expect.soft(homelocator).toBeVisible();
    await expect.soft(homelocator).toBeFocused();
    await expect.soft(homelocator).toBeAttached();
    await expect.soft(homelocator).toBeEditable();

    await expect.soft(homelocator).toContainText("Ho");
    await expect.soft(homelocator).toHaveText("Home");

    //Textbox assertion
    const textbox = await page.locator("input[class='search-input']");
    await expect.soft(textbox).toBeEditable();
    await expect.soft(textbox.isVisible()).toBeTruthy();
    await expect.soft(textbox).toBeDisabled();

    textbox.fill("headphones");
    await expect.soft(textbox).toHaveValue("headphones");

    //Attribute assertion
    await expect(homelocator).toHaveAttribute("class","nav-btn active");
    await expect(homelocator).toHaveClass("nav-btn active");

    // URL assertion
    await expect(page).toHaveURL("http://localhost:5173/");
    await expect(page).toHaveURL(/.*calhost:517/);          // to check contains

    //Title assertion
    await expect(page).toHaveTitle("demo-webapp");
    await expect(page).toHaveTitle(/.*o-web/);

})


test("playwright poll wait", async({page})=>{
    await page.goto("https://qaautomationlabs.com/testing/iframe.php");
    
    await expect.poll(async()=>{
        return await page.title();
    },{
        intervals: [2000],
        timeout: 20000,
        message: "page title not contain 'Text'"
    }).toContain("Test")

})

test("playwright__Pass_wait", async({page})=>{
    await page.goto("https://qaautomationlabs.com/testing/iframe.php");
    
    await expect(async()=>{
        await expect(page).toHaveTitle("test",{ timeout: 1000 })
        await expect(page).toHaveURL("https://qaautomationlabs.com/testing/iframe.php",{ timeout: 1000 });
    }).toPass({
        intervals: [2000],
        timeout: 30000,
    });

})
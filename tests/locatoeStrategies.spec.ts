import test, { expect } from "@playwright/test";

test("verify page title", async({page})=>{

    // Page navigation
    await page.goto("http://localhost:100/");

    // Attribute
    let title =await  page.title();
    console.log("***** " +title);

    // Assertion
    expect(title).toStrictEqual("vtiger CRM - Commercial Open Source CRM");

});

/*
const cartButton = await page.getByRole('button', {name: 'Cart (0)'});
await cartButton.click();
const homeButton = await page.getByRole('button', {name: 'Home'});
await homeButton.click();
*/

test("locator strat", async({page})=>{
    await page.goto("http://localhost:100/")
    await page.locator('input[name="user_name"]').fill("admin");
    await page.locator('input[name="user_password"]').fill("admin");
    const loginButton = await page.locator("//input[@class='button']")
    await loginButton.click();

    const newLead = await page.getByRole('link',{name:'New Lead'});
    await newLead.click();

    await page.getByText("New Ticket").click();

    
})


test("locator adv",async({page})=>{
    await page.goto("http://localhost:5173/");
    const cartButton= await page.getByRole('button',{name: 'Cart (0)'})
    await cartButton.click();
    const homeButton= await page.getByRole('button',{name: 'Home'})       ////const homeButton= await page.getBytext("Home")
    await homeButton.click();

    ;

    const searchBox= await page.getByPlaceholder("Search products...")
    await searchBox.fill("Headphones")

    const searchResult =await page.locator("//div[@class='products-grid']/div[@class='product-card']");

    const productCount = await searchResult.count();

    // validate 1 result disply for headphones : assertion
    expect (productCount).toEqual(1);

    await page.goto("http://localhost:5173/");
    const search =await page.locator("//input[@placeholder='Search products...']")
    search.fill("Headphones");

    const searchResultElement= await page.locator("//h3[text()='Wireless Headphones']");
    expect(searchResultElement).toBeVisible();

    const addToCartButton = await page.locator("//h3[text()='Wireless Headphones']/ancestor::div[@class='product-content']//button[@class='add-to-cart-btn']")
    await addToCartButton.click();

    const cartNav=await page.locator("//button[contains(text(),'Cart (') and contains(@class,'nav-btn ')]")
    await cartNav.click();

    const cartElement = await page.locator("//h3[text()='Wireless Headphones']");
    expect(cartElement).toBeVisible();

})
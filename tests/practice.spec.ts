import test, { expect, request } from "@playwright/test";


test("demo webapp", async ({page})=>{
    await page.goto("http://localhost:100/");
    let title = await page.title();

    await page.locator("//input[@name='user_name']").fill("admin"); 
    await page.locator("//input[@name='user_password']").fill("admin");    
    await page.locator("//input[@name='Login']").click(); 

    const logoutLink = page.getByRole('link', { name: 'Logout' });
    expect(logoutLink).toBeVisible();

    await page.getByRole('link',{name:'New Product'}).click();

    const productActiveCheckbox = await page.locator("//td[text()='Product Active:']/following::input[@name='discontinued']");
    await productActiveCheckbox.check();
    expect(await productActiveCheckbox.isChecked()).toBeTruthy();

    const dropdn = await page.locator("//td[text()='Manufacturer:']/following::select[@name='manufacturer']");
    await dropdn.selectOption("LexPon Inc.");

    const salesdate =await page.locator("//input[@name='sales_end_date']");
    await salesdate.clear();
    await salesdate.fill("1996-08-07");
})

test("dropdown",async ({page})=>{
    await page.goto("https://vinothqaacademy.com/iframe/");
    const frmlocator =await page.frameLocator("//iframe[@name='employeetable']");
    frmlocator.locator("//input[@id='nameInput']").fill("devabhai");
    await page.waitForTimeout(3000); 

    page.on("dialog",async dialog=>{
    await page.waitForTimeout(3000) ; 
    expect(dialog.type()).toContain('alert');
    expect(dialog.message()).toContain("Please fill out all fields");
    console.log("pop of message  : ", dialog.message() );
    
    await dialog.accept();
    })
    await page.waitForTimeout(3000) ; 
    await frmlocator.getByText("Add Row").click();

})


test("mouse" , async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.waitForTimeout(2000) ; 
    await page.getByText("Point Me").hover();
    expect(page.locator("//a[text()='Mobiles']")).toBeVisible();
    await page.waitForTimeout(2000) ; 
    await page.getByText("Copy Text").dblclick();
    await page.waitForTimeout(2000) ; 
    await page.getByText("Upload Single File").click({button : "right"});
})

test('open and switch tabs', async ({ browser }) => {
  const context = await browser.newContext();

  // First tab
  const page1 = await context.newPage();
  await page1.goto('https://example.com');

  // Second tab
  const page2 = await context.newPage();
  await page2.goto('https://playwright.dev');

  // Verify titles
  await expect(page1).toHaveTitle(/Example/);
  await expect(page2).toHaveTitle(/Playwright/);

  // Get all tabs
  const pages = context.pages();
  console.log(`Total tabs open: ${pages.length}`);
});


test("post request", async ({request})=>{
    const response = request.post("https://jsonplaceholder.typicode.com/posts",{
        headers:{'Content-Type':'application/json'},
        data:{"userId": 311,
                "title": "test title",
                "body": "Test Body"}
    })

    await expect((await response).status()).toBe(201);
    const body = await (await response).json();

    expect(body).toMatchObject({"userId": 311,
                "title": "test title",
                "body": "Test Body",
            "id": 101})
})





        

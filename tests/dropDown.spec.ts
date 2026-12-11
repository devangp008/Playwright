import test, { expect } from "@playwright/test";


test("Drop Down handling", async ({page})=>{

    await page.goto("https://qaautomationlabs.com/testing/dropdown.php");

    const dropDown = await page.getByTestId("dropdown-fruit-select");
    //Select By Option
    await dropDown.selectOption("Mango");
    // select by index
    await dropDown.selectOption({index: 2});
    console.log("Selected value: ", await dropDown.inputValue());

    // Fetch all option from dropdown
    let dropDownlist =await dropDown.all();

    for(let list of dropDownlist){
    console.log(await list.textContent());
    }

    
    //Multi option Dropdown

    const multiOption= await page.locator("//select[@id='countryDropdown']");
    await multiOption.selectOption(['India','UK'])
    await multiOption.selectOption([{index:2}, {index:1}]);

    await page.close();

    
})

//checkbox handling

test("CheckBox handling", async ({page})=>{

    await page.goto("https://qaautomationlabs.com/testing/checkbox.php");
    const checkBoxSingle = await page.locator("//input[@id='myCheckbox']");
    await checkBoxSingle.check();

    expect(await checkBoxSingle.isChecked()).toBeTruthy();

    await checkBoxSingle.uncheck();

    expect(await checkBoxSingle.isChecked()).toBeFalsy();

    const disbaleCheck = await page.locator("//input[@id='chk3']");
    await disbaleCheck.isDisabled();

    const chkall = await page.locator("//button[@id='toggleBtn']");
    await chkall.click();
    
})
import {test, expect} from '@playwright/test';

test.describe("Quality guild main page test", () => {


    test ('Header should be visible', async ({page}) =>{
        await page.goto('http://167.99.178.249:4450/');
        expect (page).toHaveTitle('Legion QA Guild Signup');
    });

    // <input type="text" id="name" name="name" class="form-control"
    // placeholder="Enter your tester alias" data-testid="name-input"
    // aria-label="Tester Alias">

    test('Name field should work correctly', async ({ page }) => {
        await page.goto('http://167.99.178.249:4450/');

        await page.getByPlaceholder('Enter your tester alias');
        await page.getByTestId("name-input");
        await page.getByLabel("Tester Alias");
        await page.locator('#name');
        // await page.locator('.form-control').fill("Lev");
        // await page.locator('//input[@id = "name"]').fill("Lev");
        await page.getByRole('textbox', {name: "Tester Alias"}).fill("3423423");



    });

});

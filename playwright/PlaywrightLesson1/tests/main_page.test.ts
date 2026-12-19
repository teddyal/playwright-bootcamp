import { test, expect } from '@playwright/test';

test.describe("Quality guild main page test", () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('http://167.99.178.249:4450/');
    });

    test.afterEach(async ({ page }) => {
        console.log("after each test")
    });

    test.beforeAll(async ({ page }) => {
        console.log("before all test")
    });

    test.afterAll(async ({ page }) => {
        console.log("after all test")
    });


    test('Header should be visible', async ({ page }) => {
        expect(page).toHaveTitle('Legion QA Guild Signup');
    });

    // <input type="text" id="name" name="name" class="form-control"
    // placeholder="Enter your tester alias" data-testid="name-input"
    // aria-label="Tester Alias">

    test('Name field should work correctly', async ({ page }) => {
        // Navigate to the page where the input field is located

        // Option 1: Using getByPlaceholder
        await page.getByPlaceholder('Enter your tester alias').fill('Lev The Wizard');

        // Option 2: Using CSS Selector by ID
        await page.locator('#name').fill('Lev The Wizard');

        // // Option 3: Using CSS Selector by Class - will not work as several elements have same name
        // await page.locator('.form-control').fill('Lev The Wizard');

        // Option 4: Using CSS Selector by Attribute (placeholder)
        await page.locator('[placeholder="Enter your tester alias"]').fill('Lev The Wizard');

        // Option 5: Using Combination of Selectors (tag, class, and attribute)
        await page.locator('input.form-control[placeholder="Enter your tester alias"]').fill('Lev The Wizard');

        // Option 6: Using XPath Selector by Placeholder
        await page.locator('//input[@placeholder="Enter your tester alias"]').fill('Lev The Wizard');

        // Option 7: Using XPath Selector by ID
        await page.locator('//input[@id="name"]').fill('Lev The Wizard');

        // Option 8: Using getByTestId
        await page.getByTestId('name-input').fill('Lev The Wizard');

        // Option 9: Using getByLabel
        await page.getByLabel('Tester Alias').fill('Lev The Wizard');
    });

    test('Email field should work correctly', async ({ page }) => {
        const email ='lev@gmail.com';

        await page.getByTestId('email-input').fill(email);
        await page.locator('//*[@id = "email"]').fill('lev@gmail.com');
        await expect(page.getByTestId('email-input')).toHaveValue(email);
        const value = await page.getByTestId('email-input').inputValue();
        console.log("the email value is " +  value);

    });

    test('File upload label should be visible', async ({ page }) => {
        const uploadLabel = await page.getByText("Upload", {exact:false});
        expect(uploadLabel).toBeVisible();
        const labelText = await uploadLabel.textContent();
        expect(labelText).toBe('Upload Your Tester Portrait:');
        expect(labelText).toContain('Upload Your Tester Portrait');

    });

    // <select id="superpower" class="form-control" data-testid="superpower-select" aria-label="QA Trait">
    //     <option value="bug_finder">Bug Hunter's Eye</option>
    //     <option value="invisibility">Stealth Testing</option>
    //     <option value="super_strength">Stress Testing Strength</option>
    //     <option value="mind_reading">User Mind Reading</option>
    //   </select>


    test('QA Traits dropdown should be functional', async ({ page }) => {
        await page.getByTestId('superpower-select').selectOption('super_strength');
        const value = await page.getByTestId('superpower-select').inputValue();
        console.log(value);
        expect(value).toBe('super_strength');
    });

    test('Speed checkbox should be functional', async ({ page }) => {
        await expect (page.getByTestId("speed-checkbox")).not.toBeChecked();
        await page.getByTestId("speed-checkbox").click();
        await expect (page.getByTestId("speed-checkbox")).toBeChecked();
    });

    test('Radio Buttons combo should be functional', async ({ page }) => {
        await expect(page.getByText("Pick Your Allegiance:")).toBeVisible();
        await expect (page.getByTestId("hero-radio")).not.toBeChecked();
        await expect (page.getByTestId("trickster-radio")).not.toBeChecked();
        await page.getByTestId("hero-radio").click();
        await expect (page.getByTestId("hero-radio")).toBeChecked();
        await expect (page.getByTestId("trickster-radio")).not.toBeChecked();
    });

    // <input type="range" id="level" name="level" min="0" max="100"
    // oninput="document.getElementById('skillLevelValue').textContent = this.value"
    // data-testid="level-range" aria-label="QA Skill Level">

    test('Level range should be functional', async ({ page }) => {
        const levelElement = await page.getByTestId("level-range");
        //    await levelElement.fill('75');
        await levelElement.focus();
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("ArrowRight");
        await page.keyboard.press("ArrowLeft");

        await expect(page.locator("#skillLevelValue")).toHaveText('51');
    });

});

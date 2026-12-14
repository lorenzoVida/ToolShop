import{test,expect} from "@playwright/test"

test("TC001-Ordenar alfabeticamente", async({page})=>{
    await page.goto("https://practicesoftwaretesting.com/")
    await expect(page).toHaveTitle(/Practice/);

    await page.getByTestId("nav-sign-in").click();
    await page.getByTestId("email").fill("customer2@practicesoftwaretesting.com");
    await page.getByTestId("password").fill("welcome01");
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("page-title")).toContainText("My account");
});

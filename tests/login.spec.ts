import{test,expect} from "@playwright/test"

test("login sucessfull", async({page})=>{
    await page.goto("https://practicesoftwaretesting.com/auth/login")
    await expect(page).toHaveTitle(/Practice/);

    await page.getByTestId("nav-sign-in").click();
    await page.getByTestId("email").fill("admin@practicesoftwaretesting.com");
    await page.getByTestId("password").fill("welcome01");
    await page.getByTestId("login-submit").click();

    await expect(page.getByTestId("page-title")).toContainText("Sales over the years");

});

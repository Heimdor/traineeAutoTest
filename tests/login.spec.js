import { test } from "@playwright/test";
import dotenv from "dotenv";
import { LoginPage } from "../pages/LoginPage.js";

dotenv.config();

const login = process.env.USERNAME;
const password = process.env.PASSWORD;
const baseURL = process.env.BASE_URL;

test.describe("Авторизация", () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto(baseURL);
  });

  test("@smoke успешная авторизация", async () => {
    await loginPage.login(login, password);
    await loginPage.assertLoginSuccess();
  });

  test("@smoke невалидные данные", async () => {
    await loginPage.login("broken_login", "broken_password");
    await loginPage.assertLoginError(
      "Username and password do not match any user in this service"
    );
  });
});

import { test } from "@playwright/test";
import dotenv from "dotenv";
import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";
import { CartPage } from "../pages/CartPage.js";

dotenv.config({ path: "./.env" });

const login = process.env.USERNAME;
const password = process.env.PASSWORD;
const baseURL = process.env.BASE_URL;

test.describe("Корзина", () => {
  let loginPage, inventoryPage, cartPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);
    cartPage = new CartPage(page);

    await loginPage.goto(baseURL);
    await loginPage.login(login, password);
  });

  test("@smoke Добавление товара в корзину", async () => {
    await inventoryPage.assertLoaded();
    await inventoryPage.addToCart("sauce-labs-backpack");
    await inventoryPage.openCart();

    await cartPage.assertProductVisible("Backpack");
  });

  test("@smoke Удаление товара из корзины", async () => {
    await inventoryPage.assertLoaded();
    await inventoryPage.addToCart("sauce-labs-bike-light");
    await inventoryPage.openCart();

    await cartPage.removeProduct("sauce-labs-bike-light");
    await cartPage.assertCartEmpty();
  });
});

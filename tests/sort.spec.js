import { test } from "@playwright/test";
import dotenv from "dotenv";
import { LoginPage } from "../pages/LoginPage.js";
import { InventoryPage } from "../pages/InventoryPage.js";

dotenv.config({ path: "./.env" });

const login = process.env.USERNAME;
const password = process.env.PASSWORD;
const baseURL = process.env.BASE_URL;

test.describe("Сортировка товаров", () => {
  let loginPage;
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    inventoryPage = new InventoryPage(page);

    await loginPage.goto(baseURL);
    await loginPage.login(login, password);
  });

  test("@smoke сортировка по имени (A → Z)", async () => {
    await inventoryPage.sortBy("az");
    await inventoryPage.assertSortedByNameAZ();
  });

  test("@smoke сортировка по имени (Z → A)", async () => {
    await inventoryPage.sortBy("za");
    await inventoryPage.assertSortedByNameZA();
  });

  test("@smoke сортировка по цене (низкая → высокая)", async () => {
    await inventoryPage.sortBy("lohi");
    await inventoryPage.assertSortedByPriceLowToHigh();
  });

  test("@smoke сортировка по цене (высокая → низкая)", async () => {
    await inventoryPage.sortBy("hilo");
    await inventoryPage.assertSortedByPriceHighToLow();
  });
});
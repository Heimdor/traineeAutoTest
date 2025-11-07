import { expect } from "@playwright/test";

export class InventoryPage {
  constructor(page) {
    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.itemNames = page.locator(".inventory_item_name");
    this.itemPrices = page.locator(".inventory_item_price");
    this.cartIcon = page.locator('[data-test="shopping-cart-link"]');
  }

  async assertLoaded() {
    await expect(this.page.locator(".inventory_list")).toBeVisible();
  }

  async sortBy(value) {
    await this.sortDropdown.selectOption(value);
  }

  async getProductNames() {
    return await this.itemNames.allTextContents();
  }

  async getProductPrices() {
    const prices = await this.itemPrices.allTextContents();
    return prices.map((p) => parseFloat(p.replace("$", "")));
  }

  async assertSortedByNameAZ() {
    const names = await this.getProductNames();
    const sorted = [...names].sort();
    expect(names).toEqual(sorted);
  }

  async assertSortedByNameZA() {
    const names = await this.getProductNames();
    const sorted = [...names].sort().reverse();
    expect(names).toEqual(sorted);
  }

  async assertSortedByPriceLowToHigh() {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sorted);
  }

  async assertSortedByPriceHighToLow() {
    const prices = await this.getProductPrices();
    const sorted = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sorted);
  }

  async addToCart(itemId) {
    await this.page.locator(`[data-test="add-to-cart-${itemId}"]`).click();
  }

  async openCart() {
    await this.cartIcon.click();
  }
}

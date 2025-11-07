import { expect } from "@playwright/test";

export class CartPage {
  constructor(page) {
    this.page = page;
    this.cartItems = page.locator(".cart_item");
  }

  async assertProductVisible(productName) {
    await expect(
      this.page.locator(".inventory_item_name", { hasText: productName })
    ).toBeVisible();
  }

  async removeProduct(itemId) {
    await this.page.locator(`[data-test="remove-${itemId}"]`).click();
  }

  async assertCartEmpty() {
    await expect(this.cartItems).toHaveCount(0);
  }
}

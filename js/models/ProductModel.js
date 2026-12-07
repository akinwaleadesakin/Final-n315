
export default class ProductModel {
  constructor() {
    this.products = [];
  }

  async loadProducts() {
    if (this.products.length > 0) {
      return this.products;
    }

    try {
      const response = await fetch("./data/products.json");

      if (!response.ok) {
        throw new Error("Unable to load coffee makers.");
      }

      this.products = await response.json();

      return this.products;
    } catch (error) {
      console.error("Product loading error:", error);
      throw error;
    }
  }

  getProduct(id) {
    return this.products.find(
      (product) => product.id === String(id)
    );
  }
}

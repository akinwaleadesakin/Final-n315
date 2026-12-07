export default class HomeController {
  constructor(productModel, homeView, cartModel) {
    this.productModel = productModel;
    this.homeView = homeView;
    this.cartModel = cartModel;
  }

  async render() {
    const products = await this.productModel.loadProducts();
    return this.homeView.render(products);
  }

  bindEvents(root, onCartChange) {
    root.querySelectorAll("[data-buy]").forEach((button) => {
      button.addEventListener("click", () => {
        const product = this.productModel.getProduct(button.dataset.buy);
        if (!product) return;
        this.cartModel.add(product);
        onCartChange();
        const original = button.innerHTML;
        button.innerHTML = "ADDED ✓";
        button.classList.add("added");
        setTimeout(() => { button.innerHTML = original; button.classList.remove("added"); }, 1100);
      });
    });
  }
}
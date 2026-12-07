export default class CartController {
  constructor(cartModel, cartView) {
    this.cartModel = cartModel;
    this.cartView = cartView;
  }

  render() {
    return this.cartView.render(this.cartModel.getItems(), this.cartModel.getSubtotal());
  }

  bindEvents(root, onCartChange) {
    root.querySelectorAll("[data-remove]").forEach((button) => {
      button.addEventListener("click", () => {
        this.cartModel.remove(button.dataset.remove);
        onCartChange();
        window.location.hash = "#cart";
      });
    });
    root.querySelector("#clear-cart")?.addEventListener("click", () => {
      this.cartModel.clear();
      onCartChange();
      window.location.hash = "#cart";
    });
  }
}
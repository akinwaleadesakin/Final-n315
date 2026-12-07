const money = (value) => new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);

export default class CartView {
  render(items, subtotal) {
    if (!items.length) {
      return `<section class="simple-page cart-page"><p class="eyebrow">YOUR BAG</p><h1>Your cart is <em>waiting.</em></h1><p class="empty-message">Looks like you haven't added a coffee maker yet.</p><a class="button button-dark" href="#home">EXPLORE COFFEE MAKERS <span>→</span></a></section>`;
    }
    return `<section class="simple-page cart-page"><p class="eyebrow">YOUR BAG</p><h1>Your coffee <em>lineup.</em></h1>
      <div class="cart-layout"><div class="cart-items">${items.map(item => `
        <article class="cart-item"><img src="${item.image}" alt="${item.name}"><div class="cart-item-info"><p class="product-type">${item.category}</p><h2>${item.name}</h2><p>Quantity: ${item.quantity}</p><button class="remove-link" data-remove="${item.id}">Remove</button></div><strong>${money(item.price * item.quantity)}</strong></article>`).join("")}</div>
        <aside class="order-summary"><h2>Order summary</h2><div><span>Subtotal</span><strong>${money(subtotal)}</strong></div><div><span>Shipping</span><strong>Calculated at checkout</strong></div><div class="summary-total"><span>Estimated total</span><strong>${money(subtotal)}</strong></div><button class="button button-dark full-width" type="button" disabled>CHECKOUT (DEMO)</button><button class="clear-cart" id="clear-cart">EMPTY CART</button><p class="summary-note">Checkout is not part of this class project.</p></aside>
      </div><a class="text-link continue-link" href="#home">← CONTINUE SHOPPING</a></section>`;
  }
}
export default class CartModel {
  constructor() {
    this.storageKey = "keurigCart";
    this.items = this.readCart();
  }

  readCart() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch {
      return [];
    }
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
  }

  add(product) {
    const existing = this.items.find((item) => item.id === product.id);
    if (existing) existing.quantity += 1;
    else this.items.push({ ...product, quantity: 1 });
    this.save();
  }

  remove(id) {
    this.items = this.items.filter((item) => item.id !== id);
    this.save();
  }

  clear() {
    this.items = [];
    this.save();
  }

  getCount() {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  getSubtotal() {
    return this.items.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  getItems() {
    return this.items;
  }
}
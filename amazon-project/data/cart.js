 import { products } from './products.js';
 export const cart = {
    items: [],
    addItem(product) {

        this.items.push(product);
        product.quantity = 1; // set quantity to 1 when adding a new product to the cart
        console.log(`Product added to cart: ${product.name}`);
        console.log(this.items);

    },
    getTotal() {
        return this.items.reduce((total, item) => total + item.priceCents, 0);
    },
    getItems() {
        return this.items;
    }
};      


 export function addToCart(index) {
  const product = products[index];

    const matchedItem = cart.items.find((item) => item.id === product.id);

    if (matchedItem) {
      matchedItem.quantity += 1;
    } else {
      cart.addItem(product);
    }

    

}

 export function updateCartQuantity() {
  let cartQuantity = 0;
    cart.items.forEach((item) => {   // <-- cart.items, not cart
      cartQuantity += item.quantity;
    });
    document.querySelector('.js-cart-quantity').textContent = cartQuantity;
  }
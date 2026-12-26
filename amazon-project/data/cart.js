 import { products } from './products.js';
 import { deliveryOptions } from './deliveryOptions.js';
 import { renderPaymentSummary } from '../scripts/checkout/paymentSummary.js';

 export let cart = {
    items: localStorage.getItem('cart') ? JSON.parse(localStorage.getItem('cart')).items : [{
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 2,
    deliveryOptionId: deliveryOptions[0].id
  },{
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 1,
    deliveryOptionId: deliveryOptions[1].id
  }
],
    addItem(product) {

        this.items.push(product);
        product.quantity = 1; // set quantity to 1 when adding a new product to the cart
        product.deliveryOptionId = deliveryOptions[0].id; // set default delivery option to the first option when adding a new product to the cart
        saveCartToLocalStorage();
        updateCartQuantity();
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

export function saveCartToLocalStorage() {
  localStorage.setItem('cart', JSON.stringify(cart));
}

 export function addToCart(index) {
  const product = products[index];

    const matchedItem = cart.items.find((item) => item.id === product.id);

    if (matchedItem) {
      matchedItem.quantity += 1;
    } else {
      cart.addItem(product);
    }
    saveCartToLocalStorage();
}




 export function updateCartQuantity() {
  let cartQuantity = 0;
    cart.items.forEach((item) => {   // <-- cart.items, not cart
      cartQuantity += item.quantity;
    });
    document.querySelector('.js-cart-quantity').textContent = cartQuantity;
    saveCartToLocalStorage();
  }

  export function deleteCartItem(productId) {
    const itemIndex = cart.items.findIndex((item) => item.id === productId);
    if (itemIndex !== -1) {
      cart.items.splice(itemIndex, 1);
      updateCartQuantity();
      saveCartToLocalStorage();
    }
  }


 export function updateDeliveryOption(productId, newDeliveryOptionId) {
  const item = cart.items.find((item) => String(item.id) === String(productId));
  if (item) {
    item.deliveryOptionId = String(newDeliveryOptionId);
    renderPaymentSummary(); // Update the payment summary after changing the delivery option
    saveCartToLocalStorage();
  }
}

  
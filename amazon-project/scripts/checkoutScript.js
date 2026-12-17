import {cart ,deleteCartItem ,updateDeliveryOption} from '../data/cart.js';
import {products} from '../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions } from '../data/deliveryOptions.js';

const today = dayjs();
const deliveryDate = today.add(7, 'days');

cart.items.forEach((item) => {
  const product = products.find((product) => product.id === item.id);
  if (product) {
    const cartItemHTML = `
      <div class="cart-item-container">
            <div class="delivery-date">
              Delivery date:  ${deliveryDate.format('dddd, MMMM D')}
            </div>

            <div class="cart-item-details-grid ">
              <img class="product-image"
                src="${product.image}">

              <div class="cart-item-details">
                <div class="product-name">
                    ${product.name}
                </div>
                <div class="product-price">
                  $${(product.priceCents / 100).toFixed(2)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label js-cart-quantity">${item.quantity}</span>
                  </span>
                  <span class="update-quantity-link link-primary">
                    Update
                  </span>
                  <span class="delete-quantity-link link-primary js-delete-quantity-link "data-product-id="${product.id}">
                    Delete
                  </span>
                </div>
              </div>
              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${deliveryOptionHTML(item)}
              </div>
            </div>
          </div>
    `;


    function deliveryOptionHTML(item) {
      let deliveryOptionHTML = '';
      deliveryOptions.forEach((option) => {
        const deliveryDate = today.add(option.estimatedDeliveryDays, 'days');
        const price = option.priceCents === 0 ? 'FREE Shipping' : `$${(option.priceCents / 100).toFixed(2)} - Shipping`;
        const isChecked = item.deliveryOptionId === option.id ? 'checked' : '';
       deliveryOptionHTML += `
          <div class="delivery-option js-delivery-option">
                  <input type="radio" ${isChecked}
                    class="delivery-option-input"
                    name="delivery-option-${item.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${deliveryDate.format('dddd, MMMM D')}
                    </div>
                    <div class="delivery-option-price">
                      ${price}
                    </div>
                  </div>
                </div>
        `;
      });
      return deliveryOptionHTML;
    }
    document.querySelectorAll('.js-delivery-option').forEach((option, index) => {
      option.addEventListener('click', () => {
        const selectedOptionId = deliveryOptions[index].id;
        updateDeliveryOption(item.id, selectedOptionId);
      });
    });
    document.querySelector('.js-order-summary').innerHTML += cartItemHTML;
    document.querySelectorAll('.js-delete-quantity-link').forEach((link) => {
      link.addEventListener('click', () => {
        const productId = link.getAttribute('data-product-id');
        deleteCartItem(productId);
        link.closest('.cart-item-container').remove();
      });
    });
  }
});
import { cart, deleteCartItem, updateDeliveryOption } from '../../data/cart.js';
import { products ,getProductById } from '../../data/products.js';
import dayjs from 'https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js';
import { deliveryOptions  , getDeliveryOptionById} from '../../data/deliveryOptions.js';
import { renderPaymentSummary } from './paymentSummary.js';

const today = dayjs();

function getDeliveryOption(deliveryOptionId) {
  return (
    deliveryOptions.find((o) => String(o.id) === String(deliveryOptionId)) ||
    deliveryOptions[0]
  );
}

function deliveryOptionHTML(item) {
  const selectedOption = getDeliveryOption(item.deliveryOptionId);
  let html = '';

  deliveryOptions.forEach((option) => {
    const date = today.add(option.estimatedDeliveryDays, 'days');
    const price =
      option.priceCents === 0
        ? 'FREE Shipping'
        : `$${(option.priceCents / 100).toFixed(2)} - Shipping`;
    const isChecked = String(option.id) === String(selectedOption.id) ? 'checked' : '';

    html += `
      <div class="delivery-option js-delivery-option"
        data-product-id="${item.id}"
        data-delivery-option-id="${option.id}">
        <input type="radio" ${isChecked}
          class="delivery-option-input"
          name="delivery-option-${item.id}">
        <div>
          <div class="delivery-option-date">${date.format('dddd, MMMM D')}</div>
          <div class="delivery-option-price">${price}</div>
        </div>
      </div>
    `;
  });

  return html;
}

export function renderOrderSummary() {
  let orderSummaryHTML = '';

  cart.items.forEach((item) => {
    const product = getProductById(item.id);
    if (!product) return;

    const selectedOption = getDeliveryOption(item.deliveryOptionId);
    const deliveryDate = today.add(selectedOption.estimatedDeliveryDays, 'days');

    orderSummaryHTML += `
      <div class="cart-item-container">
        <div class="delivery-date">
          Delivery date: ${deliveryDate.format('dddd, MMMM D')}
        </div>

        <div class="cart-item-details-grid">
          <img class="product-image" src="${product.image}">

          <div class="cart-item-details">
            <div class="product-name">${product.name}</div>
            <div class="product-price">$${(product.priceCents / 100).toFixed(2)}</div>
            <div class="product-quantity">
              <span>
                Quantity: <span class="quantity-label js-quantity-label js-cart-quantity">${item.quantity}</span>
              </span>
              <span class="update-quantity-link link-primary">Update</span>
              <span class="delete-quantity-link link-primary js-delete-quantity-link"
                data-product-id="${product.id}">Delete</span>
            </div>
          </div>

          <div class="delivery-options">
            <div class="delivery-options-title">Choose a delivery option:</div>
            ${deliveryOptionHTML(item)}
          </div>
        </div>
      </div>
    `;
  });

  // write to the page ONCE
  document.querySelector('.js-order-summary').innerHTML = orderSummaryHTML;

  // attach listeners AFTER the elements exist
  document.querySelectorAll('.js-delivery-option').forEach((element) => {
    element.addEventListener('click', () => {
      const { productId, deliveryOptionId } = element.dataset;
      updateDeliveryOption(productId, deliveryOptionId);
      renderOrderSummary();
    });
  });

  document.querySelectorAll('.js-delete-quantity-link').forEach((link) => {
    link.addEventListener('click', () => {
      deleteCartItem(link.dataset.productId);
      renderPaymentSummary();
      renderOrderSummary();
    });
  });
}

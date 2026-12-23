import { cart } from '../../data/cart.js';
import { products, getProductById } from '../../data/products.js';
import { deliveryOptions, getDeliveryOptionById } from '../../data/deliveryOptions.js';


export function renderPaymentSummary() {
    cart.items.forEach((item) => {
        const product = getProductById(item.id);
        if (!product) return;

        const itemTotal = (product.priceCents * item.quantity) / 100;
        const deliveryOption = getDeliveryOptionById(item.deliveryOptionId); // Ensure the delivery option is retrieved, even if not used here
        deliveryOption.priceCents = deliveryOption.priceCents || 0; // Default to 0 if undefined

        const deliveryTotal = (deliveryOption.priceCents * item.quantity) / 100;
        const taxCents = Math.round((itemTotal + deliveryTotal) * 0.1 * 100); // Assuming a 10% tax rate
        const taxTotal = taxCents / 100;
        const totalCost = itemTotal + deliveryTotal + taxTotal;

        console.log(`Product: ${product.name}, Quantity: ${item.quantity}, Total: $${totalCost.toFixed(2)}`);
    

    const paymentSummaryElement =`
     <div class="payment-summary-title">
            Order Summary
          </div>

          <div class="payment-summary-row">
            <div>Items (3):</div>
            <div class="payment-summary-money">$${itemTotal.toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${deliveryTotal.toFixed(2)}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${(itemTotal + deliveryTotal).toFixed(2)}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (10%):</div>
            <div class="payment-summary-money">$${taxTotal.toFixed(2)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${totalCost.toFixed(2)}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
`;

document.querySelector('.js-payment-summary').innerHTML = paymentSummaryElement;
});
}
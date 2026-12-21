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
    });
}
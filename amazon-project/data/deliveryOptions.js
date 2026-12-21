export const deliveryOptions = [
    {
        id: 1,
        estimatedDeliveryDays:7,
        priceCents: 0
    },
    {
        id: 2,
        estimatedDeliveryDays:3,
        priceCents: 499
    },
    {
        id: 3,
        estimatedDeliveryDays:1,
        priceCents: 999
    }
];


export function getDeliveryOptionById(deliveryOptionId) {
    return deliveryOptions.find((option) => String(option.id) === String(deliveryOptionId)) || deliveryOptions[0];
}


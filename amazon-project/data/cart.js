const cart = {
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
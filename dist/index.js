"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const cart_model_1 = require("./model/cart.model");
const user_model_1 = require("./model/user.model");
const cart = new cart_model_1.Cart();
const category = {
    id: 1,
    name: "Televisor"
};
const product = {
    id: 1,
    name: "TV 56 polegadas",
    price: 2500,
    image: "imagem.jpg",
    category: category,
    discount: 0.2
};
const user = new user_model_1.User(1, "Luis", "luis@email.com", user_model_1.Role.CUSTOMER);
console.log("Usuário:", user.username);
console.log("Produto:", product.name);
console.log("Categoria:", product.category.name);
cart.addItem(product, 2);
cart.addItem(product, 1);
console.log("Carrinho:", cart.items);
console.log("Total de itens:", cart.getTotalItems());
console.log("Preço final:", cart.getFinalPrice());
//# sourceMappingURL=index.js.map
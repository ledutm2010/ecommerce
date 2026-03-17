import { Product } from "./model/product.model"
import { Category } from "./model/category.model"
import { Cart } from "./model/cart.model"
import { User, Role } from "./model/user.model"

const cart = new Cart()

const category: Category = {
    id: 1,
    name: "Televisor"
}

const product: Product = {
    id: 1,
    name: "TV 56 polegadas",
    price: 2500,
    image: "imagem.jpg",
    category: category,
    discount: 0.2
}

const user = new User(
    1,
    "Luis",
    "luis@email.com",
    Role.CUSTOMER
)

console.log("Usuário:", user.username)
console.log("Produto:", product.name)
console.log("Categoria:", product.category.name)

cart.addItem(product, 2)
cart.addItem(product, 1)

console.log("Carrinho:", cart.items)
console.log("Total de itens:", cart.getTotalItems())
console.log("Preço final:", cart.getFinalPrice())
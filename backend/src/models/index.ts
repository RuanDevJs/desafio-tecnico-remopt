import { Order } from "./order.js";
import { OrderItem } from "./order-item.js";
import { Product } from "./product.js";

Order.hasMany(OrderItem, { foreignKey: "orderId" });
OrderItem.belongsTo(Order, { foreignKey: "orderId" });

Product.hasMany(OrderItem, { foreignKey: "productId" });
OrderItem.belongsTo(Product, { foreignKey: "productId" });

export { Order, OrderItem, Product };

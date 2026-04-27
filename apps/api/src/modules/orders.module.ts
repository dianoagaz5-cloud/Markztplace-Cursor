import { Body, Controller, Get, Module, Post } from "@nestjs/common";

type OrderItem = { catalogId: number; quantity: number; unitPriceFcfa: number };
type Order = {
  id: number;
  buyerId: number;
  city: "COTONOU" | "ABOMEY_CALAVI" | "PORTO_NOVO" | "NATIONAL";
  shippingType: "STANDARD" | "FREE";
  totalFcfa: number;
  items: OrderItem[];
  status: "PENDING" | "PAID" | "SHIPPED";
};

const orders: Order[] = [];

@Controller("orders")
class OrdersController {
  @Post()
  createOrder(@Body() payload: Omit<Order, "id" | "status">) {
    const order: Order = { ...payload, id: orders.length + 1, status: "PENDING" };
    orders.push(order);
    return order;
  }

  @Get()
  listOrders() {
    return orders;
  }
}

@Module({
  controllers: [OrdersController]
})
export class OrdersModule {}

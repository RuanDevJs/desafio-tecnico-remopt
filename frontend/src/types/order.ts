export type OrderItem = {
  id: string;
  quantity: number;
  unitPrice: string;
  Product: {
    id: string;
    name: string;
  };
};

export type Order = {
  id: string;
  total: string;
  createdAt: string;
  OrderItems: OrderItem[];
};

export interface FindAllOrdersResponse {
  data: Order[];
}

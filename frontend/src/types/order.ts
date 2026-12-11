export type OrderLine = {
  id: string;
  productName: string;
  quantity: number;
  unitPrice: string;
};

export type Order = {
  id: string;
  total: string;
  createdAt: string;
  items: OrderLine[];
};

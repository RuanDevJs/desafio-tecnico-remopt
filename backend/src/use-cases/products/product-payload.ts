export type CreateProductPayload = {
  name: string;
  price: number;
  stock: number;
};

export type UpdateProductPayload = {
  name: string | undefined;
  price: number | undefined;
  stock: number | undefined;
};

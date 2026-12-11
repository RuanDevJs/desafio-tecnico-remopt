export type Product = {
  id: string;
  name: string;
  price: string;
  stock: number;
  createdAt?: string;
  updatedAt?: string;
};

export interface FindAllProductsResponse {
  data: Product[];
}
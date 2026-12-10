export type Product = {
  id: string;
  name: string;
  price: string;
  stock: number;
};

export interface FindAllProductsResponse {
  data: Product[];
}
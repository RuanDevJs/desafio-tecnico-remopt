import { Product } from "../models/product.js";

const sampleProducts = [
  { name: "Arroz branco 5kg", price: "22.90", stock: 40 },
  { name: "Feijão carioca 1kg", price: "8.50", stock: 30 },
  { name: "Açúcar refinado 1kg", price: "4.79", stock: 25 },
  { name: "Café torrado 500g", price: "18.90", stock: 15 },
  { name: "Leite integral 1L", price: "5.49", stock: 50 },
  { name: "Óleo de soja 900ml", price: "7.29", stock: 20 },
  { name: "Macarrão espaguete 500g", price: "4.39", stock: 35 },
  { name: "Farinha de trigo 1kg", price: "5.19", stock: 18 },
  { name: "Sal refinado 1kg", price: "2.49", stock: 60 },
  { name: "Molho de tomate 340g", price: "3.29", stock: 22 },
  { name: "Biscoito cream cracker", price: "4.99", stock: 12 },
  { name: "Sabão em pó 1kg", price: "12.90", stock: 8 },
  { name: "Papel higiênico 12un", price: "18.50", stock: 10 },
  { name: "Detergente neutro 500ml", price: "2.79", stock: 16 },
  { name: "Achocolatado 400g", price: "9.90", stock: 0 },
];

export async function seedProducts(): Promise<void> {
  let createdCount = 0;

  for (const product of sampleProducts) {
    const [, created] = await Product.findOrCreate({
      where: { name: product.name },
      defaults: product,
    });

    if (created) {
      createdCount += 1;
    }
  }

  if (createdCount > 0) {
    console.log(`${createdCount} produtos de exemplo inseridos.`);
  }
}

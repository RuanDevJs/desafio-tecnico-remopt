import { z } from "zod";

export const ProductPayloadSchema = z.object({
  name: z
    .string()
    .min(5, "O nome do produto deve conter no mínimo 5 caracteres!")
    .max(255, "O nome do produto deve ter no máximo 255 caracteres."),
  price: z.number().positive("O preço deve ser maior que zero."),
  stock: z
    .number()
    .int("A quantidade deve ser um número inteiro.")
    .nonnegative("A quantidade não pode ser negativa."),
});

export type ProductPayload = z.infer<typeof ProductPayloadSchema>;

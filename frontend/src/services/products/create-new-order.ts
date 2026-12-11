import { z } from "zod";

import { http } from "../http";

export const CreateOrderPayloadSchema = z.object({
  data: z.array(
    z.object({
      productId: z.uuid("ID do produto inválido"),
      quantity: z.number().int("A quantidade deve ser um número inteiro!").positive("A quantidade deve ser positivo!"),
    }),
  )
    .min(1, "O carrinho não pode estar vazio!")
}).refine((payload) => new Set(payload.data.map(({ productId }) => productId)).size === payload.data.length, {
  message: "O carrinho não pode repetir o mesmo produto.",
  path: ["data"]
});

export type TypeCreateOrderPayload = z.infer<typeof CreateOrderPayloadSchema>;

export async function createNewOrder(payload: TypeCreateOrderPayload) { return (await http.post("/orders", { data: [...payload.data] })) }
import type { Request, Response } from "express";
import { z, ZodError } from "zod";
import CreateNewOrderUseCase from "../use-cases/orders/create-new-order-use-case.js";

function handleError(error: unknown, response: Response) {
  if (error instanceof ZodError) return response.status(400).json({ message: error.issues[0]?.message })
}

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

export type CreateOrderPayload = z.infer<typeof CreateOrderPayloadSchema>;

export async function save(request: Request, response: Response) {

  try {
    const payload: CreateOrderPayload = CreateOrderPayloadSchema.parse(request.body);
    const createNewOrderUseCase = new CreateNewOrderUseCase();
    createNewOrderUseCase.execute(payload);
    return response.send(payload)
  } catch (error) {
    return handleError(error, response);
  }
}

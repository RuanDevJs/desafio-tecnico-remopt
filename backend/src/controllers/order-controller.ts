import type { Request, Response } from "express";
import { z, ZodError } from "zod";
import { InsufficientStockError } from "../errors/insufficient-stock-error.js";
import { NotFoundError } from "../errors/not-found-error.js";
import CreateNewOrderUseCase from "../use-cases/orders/create-new-order-use-case.js";
import DeleteOrderUseCase from "../use-cases/orders/delete-order-use-case.js";
import FindAllOrdersUseCase from "../use-cases/orders/find-all-orders-use-case.js";
import FindOrderByIdUseCase from "../use-cases/orders/find-order-by-id-use-case.js";
import UpdateOrderUseCase from "../use-cases/orders/update-order-use-case.js";

function handleError(error: unknown, response: Response) {
  if (error instanceof ZodError) {
    return response.status(400).json({ message: error.issues[0]?.message ?? "Dados inválidos." });
  }

  if (error instanceof NotFoundError) {
    return response.status(404).json({ message: error.message });
  }

  if (error instanceof InsufficientStockError) {
    return response.status(409).json({ message: error.message });
  }

  return response.status(500).json({ message: "Erro interno ao processar a requisição." });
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

export async function findAll(_request: Request, response: Response) {
  try {
    const orders = await new FindAllOrdersUseCase().execute();
    return response.status(200).json({ data: orders });
  } catch (error) {
    return handleError(error, response);
  }
}

export async function findById(request: Request, response: Response) {
  try {
    const id = z.uuid().parse(request.params.id);
    const order = await new FindOrderByIdUseCase().execute(id);
    return response.status(200).json({ data: order });
  } catch (error) {
    if (error instanceof ZodError) {
      return response.status(400).json({ message: "ID do pedido inválido." });
    }

    return handleError(error, response);
  }
}

export async function save(request: Request, response: Response) {
  try {
    const payload: CreateOrderPayload = CreateOrderPayloadSchema.parse(request.body);
    const order = await new CreateNewOrderUseCase().execute(payload);
    return response.status(201).json({ data: order });
  } catch (error) {
    return handleError(error, response);
  }
}

export async function update(request: Request, response: Response) {
  try {
    const id = z.uuid().parse(request.params.id);
    const payload: CreateOrderPayload = CreateOrderPayloadSchema.parse(request.body);
    const order = await new UpdateOrderUseCase().execute(id, payload);
    return response.status(200).json({ data: order });
  } catch (error) {
    if (error instanceof ZodError) {
      const invalidId = error.issues.every((issue) => issue.path.length === 0);
      if (invalidId) {
        return response.status(400).json({ message: "ID do pedido inválido." });
      }
    }

    return handleError(error, response);
  }
}

export async function remove(request: Request, response: Response) {
  try {
    const id = z.uuid().parse(request.params.id);
    await new DeleteOrderUseCase().execute(id);
    return response.status(204).send();
  } catch (error) {
    if (error instanceof ZodError) {
      return response.status(400).json({ message: "ID do pedido inválido." });
    }

    return handleError(error, response);
  }
}

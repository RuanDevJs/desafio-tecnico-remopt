import type { Request, Response } from "express";
import { z, ZodError } from "zod";
import { NotFoundError } from "../errors/not-found-error.js";
import CreateNewProductUseCase from "../use-cases/products/create-new-product-use-case.js";
import FindAllProductsUseCase from "../use-cases/products/find-all-products-use-case.js";
import FindProductByIdUseCase from "../use-cases/products/find-product-by-id-use-case.js";
import FindProductsByNameUseCase from "../use-cases/products/find-products-by-name-use-case.js";
import DeleteProductUseCase from "../use-cases/products/delete-product-use-case.js";
import UpdateProductUseCase from "../use-cases/products/update-product-use-case.js";

const createProductPayloadSchema = z.object({
  name: z.string().min(5, "O nome do produto deve conter no mínimo 5 caracteres!"),
  price: z.number().positive("O preço deve ser maior que zero."),
  stock: z.number().int().nonnegative("O estoque não pode ser negativo."),
});

const updateProductPayloadSchema = z
  .object({
    name: z.string().min(5, "O nome do produto deve conter no mínimo 5 caracteres!").optional(),
    price: z.number().positive("O preço deve ser maior que zero.").optional(),
    stock: z.number().int().nonnegative("O estoque não pode ser negativo.").optional(),
  })
  .refine(
    (payload) => payload.name !== undefined || payload.price !== undefined || payload.stock !== undefined,
    { message: "Informe ao menos um campo para atualizar.", path: ["payload"] },
  );

function handleError(error: unknown, response: Response) {
  if (error instanceof ZodError) {
    return response.status(400).json({ message: error.issues[0]?.message ?? "Dados inválidos." });
  }

  if (error instanceof NotFoundError) {
    return response.status(404).json({ message: error.message });
  }

  return response.status(500).json({ message: "Erro interno ao processar a requisição." });
}

export async function findAll(request: Request, response: Response) {
  try {
    const name = typeof request.query.name === "string" ? request.query.name.trim() : "";
    const products = name ? await new FindProductsByNameUseCase().execute(name) : await new FindAllProductsUseCase().execute();
    return response.status(200).json({ data: products });
  } catch (error) {
    return handleError(error, response);
  }
}

export async function findById(request: Request, response: Response) {
  try {
    const id = z.string().uuid().parse(request.params.id);
    const product = await new FindProductByIdUseCase().execute(id);
    return response.status(200).json({ data: product });
  } catch (error) {
    if (error instanceof ZodError) {
      return response.status(400).json({ message: "ID do produto inválido." });
    }

    return handleError(error, response);
  }
}

export async function create(request: Request, response: Response) {
  try {
    const payload = createProductPayloadSchema.parse(request.body);
    const product = await new CreateNewProductUseCase().execute(payload);
    return response.status(201).json({ data: product });
  } catch (error) {
    return handleError(error, response);
  }
}

export async function update(request: Request, response: Response) {
  try {
    const id = z.uuid().parse(request.params.id);
    const payload = updateProductPayloadSchema.parse(request.body);
    const product = await new UpdateProductUseCase().execute(id, { name: payload.name, price: payload.price, stock: payload.stock });
    return response.status(200).json({ data: product });
  } catch (error) {
    if (error instanceof ZodError) {
      const invalidId = error.issues.every((issue) => issue.path.length === 0);
      if (invalidId) {
        return response.status(400).json({ message: "ID do produto inválido." });
      }
    }

    return handleError(error, response);
  }
}

export async function remove(request: Request, response: Response) {
  try {
    const id = z.uuid().parse(request.params.id);
    await new DeleteProductUseCase().execute(id);
    return response.status(204).send();
  } catch (error) {
    if (error instanceof ZodError) {
      return response.status(400).json({ message: "ID do produto inválido." });
    }

    return handleError(error, response);
  }
}

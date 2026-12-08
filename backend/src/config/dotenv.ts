import { z } from "zod";

const dotEnvSchema = z.object({
  SERVER_HOST: z.string().default("localhost"),
  SERVER_PORT: z.string().default("5150"),
  DATABASE_USERNAME: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_PORT: z.string()
});

export const dotenv = dotEnvSchema.parse(process.env);

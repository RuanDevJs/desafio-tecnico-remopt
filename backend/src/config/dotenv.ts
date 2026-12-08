import { z } from "zod";

const dotEnvSchema = z.object({
  SERVER_HOST: z.string(),
  SERVER_PORT: z.string(),
  DATABASE_USERNAME: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_PORT: z.string()
});

export const dotenv = dotEnvSchema.parse(process.env);

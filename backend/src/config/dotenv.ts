import { z } from "zod";

const dotEnvSchema = z.object({
  NODE_ENV: z.enum(["dev", "test", "prod"]).default("dev"),
  SERVER_HOST: z.string(),
  SERVER_PORT: z.string(),
  DATABASE_USERNAME: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_PORT: z.string()
});

export const dotenv = dotEnvSchema.parse(process.env);

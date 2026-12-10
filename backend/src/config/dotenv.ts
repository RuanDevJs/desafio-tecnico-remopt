import { z } from "zod";
import { config } from "dotenv"

const NODE_ENV = process.env.NODE_ENV!;
config({ path: `.env.${NODE_ENV}`, override: NODE_ENV === "dev" || NODE_ENV === "test" ? true : false })

const dotEnvSchema = z.object({
  NODE_ENV: z.enum(["dev", "test", "prod"]).default("dev"),
  SERVER_HOST: z.string(),
  SERVER_PORT: z.string(),
  DATABASE_HOST: z.string().default("localhost"),
  DATABASE_USERNAME: z.string(),
  DATABASE_PASSWORD: z.string(),
  DATABASE_NAME: z.string(),
  DATABASE_PORT: z.string()
});

export const dotenv = dotEnvSchema.parse(process.env);

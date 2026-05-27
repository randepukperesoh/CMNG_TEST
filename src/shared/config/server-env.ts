import { z } from "zod";

const serverEnvSchema = z.object({
  API_KEY: z.string().min(1),
  API_URL: z.string().url().default("http://localhost:8000"),
});

export const serverEnv = serverEnvSchema.parse({
  API_KEY: process.env.API_KEY,
  API_URL: process.env.API_URL,
});

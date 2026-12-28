import z from "zod";

const config = z.object({
  NODE_ENV: z.enum(["development", "production", "staging"]),
  PORT: z.coerce.number().int().min(1000),
  BASE_URL: z.string().startsWith("http"),
  AUTH_PATH: z.string(),
  BETTER_AUTH_SECRET: z.string(),
  POSTGRES_USER: z.string().min(1),
  POSTGRES_DB: z.string().min(1),
  POSTGRES_PASSWORD: z.string().min(1),
  DATABASE_URL: z.string().min(1),
  CORS_ORIGIN: z.string().min(1),
});

type Env = z.infer<typeof config>;

const ENV: Env = config.parse(process.env);

export default ENV;

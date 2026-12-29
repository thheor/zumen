import { betterAuth } from "better-auth";
import { openAPI } from "better-auth/plugins";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import db from "../../database/db";
import * as schema from "../../database/schema";
import ENV from "../../config/config";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    usePlural: true,
    schema: schema,
  }),
  baseURL: ENV.BASE_URL,
  basePath: ENV.AUTH_PATH,
  plugins: [openAPI()],
});

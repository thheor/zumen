import { drizzle } from "drizzle-orm/node-postgres";
import ENV from "../config/config";

const db = drizzle(ENV.DATABASE_URL);

export default db;

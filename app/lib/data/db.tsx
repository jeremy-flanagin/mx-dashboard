import 'server-only';
import postgres from "postgres";

export const sql = postgres(process.env.DATABASE_URL!, {
    ssl: process.env.NODE_ENV != "development",
    user: process.env.DATABASE_USERNAME!,
    password: process.env.DATABASE_PASSWORD!,
    connect_timeout: 5
});
import dotenv from "dotenv";

dotenv.config();

export const env = {
    PORT: process.env.PORT,
    DB_CONNECTION_URL: process.env.DB_URL
}
import dotenv from "dotenv";
dotenv.config();

export const KAFKA_BROKER = process.env.KAFKA_BROKER as string;
export const KAFKA_PASSWORD = process.env.KAFKA_PASSWORD as string;
export const KAFKA_USER = process.env.KAFKA_USER as string;

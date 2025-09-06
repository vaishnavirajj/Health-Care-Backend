import { neon } from "@neondatabase/serverless";
import dotenv from "dotenv";

dotenv.config();

const {DATABASE_URL} = process.env;


//create a connection to the database
export const sql = neon(
    process.env.DATABASE_URL
)


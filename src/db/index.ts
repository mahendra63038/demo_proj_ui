import fs from 'fs';
import { Pool } from 'pg';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './schema';
import dotenv from 'dotenv';

dotenv.config();

console.log(fs.readFileSync('./cert/ca.pem'));

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: {
    rejectUnauthorized: true,
    ca: fs.readFileSync('./cert/ca.pem', 'utf-8'),
    
  },
});
c

export const db = drizzle(pool, { schema });

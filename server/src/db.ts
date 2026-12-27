import 'dotenv/config';
import { Pool } from 'pg';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error('DATABASE_URL is required');

// Use the database driver's parameter binding and real PostgreSQL transactions.
export const pool = new Pool({ connectionString });
export const query = (text: string, params?: any[]) => pool.query(text, params);
export default pool;

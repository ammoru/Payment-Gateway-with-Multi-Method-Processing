import pg from 'pg';
import { readFileSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { seedTestMerchant } from '../services/merchantService.js';

const { Pool } = pg;
const __dirname = new URL('.', import.meta.url).pathname;

const pool = new Pool({
  user: process.env.DB_USER || 'gateway_user',
  password: process.env.DB_PASSWORD || 'gateway_pass',
  host: process.env.DB_HOST || 'postgres',
  port: process.env.DB_PORT || 5432,
  database: process.env.DB_NAME || 'payment_gateway'
});

pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
});

export const query = (text, params) => {
  return pool.query(text, params);
};

export const getClient = () => {
  return pool.connect();
};

export const initializeDatabase = async () => {
  try {
    // Test connection
    const result = await pool.query('SELECT NOW()');
    console.log('✓ Database connection successful');

    // Read schema file
    const schemaPath = join(__dirname, '..', 'db', 'schema.sql');
    const schema = readFileSync(schemaPath, 'utf8');

    // Execute schema creation
    const statements = schema.split(';').filter(stmt => stmt.trim());
    for (const statement of statements) {
      if (statement.trim()) {
        await pool.query(statement);
      }
    }
    console.log('✓ Database schema created/verified');

    // Seed test merchant
    await seedTestMerchant();
    console.log('✓ Test merchant seeded');

    return true;
  } catch (error) {
    console.error('Database initialization error:', error.message);
    throw error;
  }
};

export default pool;

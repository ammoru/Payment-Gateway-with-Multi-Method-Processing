import { query } from '../config/database.js';
import { TEST_MERCHANT } from '../config/constants.js';
import { getCurrentTimestamp } from '../utils/helpers.js';

export const seedTestMerchant = async () => {
  try {
    // Check if test merchant already exists
    const result = await query(
      'SELECT id FROM merchants WHERE email = $1',
      [TEST_MERCHANT.EMAIL]
    );

    if (result.rows.length > 0) {
      console.log('Test merchant already exists, skipping seeding');
      return;
    }

    // Create test merchant
    await query(
      `INSERT INTO merchants (id, name, email, api_key, api_secret, is_active, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        TEST_MERCHANT.ID,
        TEST_MERCHANT.NAME,
        TEST_MERCHANT.EMAIL,
        TEST_MERCHANT.API_KEY,
        TEST_MERCHANT.API_SECRET,
        true,
        getCurrentTimestamp(),
        getCurrentTimestamp()
      ]
    );

    console.log('Test merchant seeded successfully');
  } catch (error) {
    console.error('Failed to seed test merchant:', error.message);
    throw error;
  }
};

export const getMerchantById = async (merchantId) => {
  const result = await query(
    'SELECT * FROM merchants WHERE id = $1',
    [merchantId]
  );
  return result.rows[0] || null;
};

export const getMerchantByApiKey = async (apiKey) => {
  const result = await query(
    'SELECT * FROM merchants WHERE api_key = $1',
    [apiKey]
  );
  return result.rows[0] || null;
};

export default {
  seedTestMerchant,
  getMerchantById,
  getMerchantByApiKey
};

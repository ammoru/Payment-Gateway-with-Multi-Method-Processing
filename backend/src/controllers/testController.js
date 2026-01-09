import { query } from '../config/database.js';
import { TEST_MERCHANT, HTTP_STATUS } from '../config/constants.js';

export const getTestMerchantHandler = async (req, res) => {
  try {
    const result = await query(
      'SELECT id, email, api_key FROM merchants WHERE id = $1',
      [TEST_MERCHANT.ID]
    );

    if (result.rows.length === 0) {
      return res.status(HTTP_STATUS.NOT_FOUND).json({
        error: {
          code: 'NOT_FOUND_ERROR',
          description: 'Test merchant not found'
        }
      });
    }

    const merchant = result.rows[0];

    res.status(HTTP_STATUS.OK).json({
      id: merchant.id,
      email: merchant.email,
      api_key: merchant.api_key,
      seeded: true
    });
  } catch (error) {
    console.error('Get test merchant error:', error);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Failed to retrieve test merchant'
      }
    });
  }
};

export default {
  getTestMerchantHandler
};

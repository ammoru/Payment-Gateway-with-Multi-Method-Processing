import { query } from '../config/database.js';
import { ERROR_CODES, HTTP_STATUS } from '../config/constants.js';

export const authMiddleware = async (req, res, next) => {
  try {
    const apiKey = req.headers['x-api-key'];
    const apiSecret = req.headers['x-api-secret'];

    if (!apiKey || !apiSecret) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        error: {
          code: ERROR_CODES.AUTHENTICATION_ERROR,
          description: 'Missing API credentials'
        }
      });
    }

    const result = await query(
      'SELECT id, name, email FROM merchants WHERE api_key = $1 AND api_secret = $2 AND is_active = true',
      [apiKey, apiSecret]
    );

    if (result.rows.length === 0) {
      return res.status(HTTP_STATUS.UNAUTHORIZED).json({
        error: {
          code: ERROR_CODES.AUTHENTICATION_ERROR,
          description: 'Invalid API credentials'
        }
      });
    }

    req.merchant = result.rows[0];
    next();
  } catch (error) {
    console.error('Auth middleware error:', error.message);
    res.status(HTTP_STATUS.INTERNAL_ERROR).json({
      error: {
        code: 'INTERNAL_ERROR',
        description: 'Authentication failed'
      }
    });
  }
};

export default authMiddleware;

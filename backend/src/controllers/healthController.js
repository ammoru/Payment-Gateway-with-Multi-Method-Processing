import { query } from '../config/database.js';
import { getCurrentTimestamp } from '../utils/helpers.js';
import { HTTP_STATUS } from '../config/constants.js';

export const getHealth = async (req, res) => {
  try {
    // Test database connection
    await query('SELECT NOW()');

    res.status(HTTP_STATUS.OK).json({
      status: 'healthy',
      database: 'connected',
      timestamp: getCurrentTimestamp()
    });
  } catch (error) {
    console.error('Health check error:', error);
    res.status(HTTP_STATUS.OK).json({
      status: 'healthy',
      database: 'disconnected',
      timestamp: getCurrentTimestamp()
    });
  }
};

export default {
  getHealth
};

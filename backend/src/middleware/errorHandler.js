import { HTTP_STATUS } from '../config/constants.js';

const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error response
  const status = err.status || HTTP_STATUS.INTERNAL_ERROR;
  const code = err.code || 'INTERNAL_ERROR';
  const description = err.message || 'An unexpected error occurred';

  res.status(status).json({
    error: {
      code,
      description
    }
  });
};

export default errorHandler;

import { errorResponse } from '../utils/response.util.js'
import { logger } from '../utils/logger.util.js'

/**
 * Global error handling middleware
 * Catches all errors and returns standardized error responses
 */
export const errorHandler = (err, req, res, next) => {
  logger.error('Error occurred', {
    message: err.message,
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
    path: req.path,
    method: req.method
  })

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 401, 'Invalid token')
  }

  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 401, 'Token expired')
  }

  // Validation errors
  if (err.isJoi) {
    const errors = err.details.map(detail => ({
      field: detail.path.join('.'),
      message: detail.message
    }))
    return errorResponse(res, 400, 'Validation failed', errors)
  }

  // Mongoose validation errors
  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(e => ({
      field: e.path,
      message: e.message
    }))
    return errorResponse(res, 400, 'Validation failed', errors)
  }

  // Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern)[0]
    return errorResponse(res, 409, `${field} already exists`)
  }

  // Default error
  const message = process.env.NODE_ENV === 'production' 
    ? 'Internal server error' 
    : err.message

  return errorResponse(res, err.statusCode || 500, message)
}


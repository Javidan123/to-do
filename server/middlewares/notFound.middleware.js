import { errorResponse } from '../utils/response.util.js'

/**
 * 404 Not Found middleware
 * Handles requests to non-existent routes
 */
export const notFound = (req, res, next) => {
  errorResponse(res, 404, `Route ${req.originalUrl} not found`)
}


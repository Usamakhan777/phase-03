// Utility functions for the application

/**
 * Build MongoDB filter object from query parameters
 * @param {Object} query - Query parameters
 * @returns {Object} MongoDB filter object
 */
const buildFilter = (query) => {
  const filter = {};

  if (query.priority) {
    filter.priority = query.priority;
  }

  if (query.completed !== undefined) {
    filter.completed = query.completed === 'true' || query.completed === true;
  }

  if (query.isArchived !== undefined) {
    filter.isArchived = query.isArchived === 'true' || query.isArchived === true;
  }

  if (query.tags) {
    const tagArray = query.tags.split(',').map((tag) => tag.trim());
    filter.tags = { $in: tagArray };
  }

  if (query.dueDateFrom || query.dueDateTo) {
    filter.dueDate = {};
    if (query.dueDateFrom) {
      filter.dueDate.$gte = new Date(query.dueDateFrom);
    }
    if (query.dueDateTo) {
      const endDate = new Date(query.dueDateTo);
      endDate.setHours(23, 59, 59, 999);
      filter.dueDate.$lte = endDate;
    }
  }

  return filter;
};

/**
 * Build MongoDB sort object from query parameters
 * @param {string} sortBy - Field to sort by
 * @param {string} sortOrder - Sort order (asc or desc)
 * @returns {Object} MongoDB sort object
 */
const buildSort = (sortBy = 'createdAt', sortOrder = 'desc') => {
  const sortObj = {};
  const direction = sortOrder === 'asc' ? 1 : -1;

  sortObj[sortBy] = direction;
  return sortObj;
};

/**
 * Calculate pagination offsets
 * @param {number} page - Page number
 * @param {number} limit - Items per page
 * @returns {Object} skip and limit values
 */
const calculatePagination = (page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  return {
    skip,
    limit,
  };
};

/**
 * Build pagination metadata
 * @param {number} totalCount - Total number of items
 * @param {number} page - Current page
 * @param {number} limit - Items per page
 * @returns {Object} Pagination metadata
 */
const buildPaginationMetadata = (totalCount, page, limit) => {
  const totalPages = Math.ceil(totalCount / limit);

  return {
    totalTodos: totalCount,
    currentPage: page,
    totalPages,
    limit,
  };
};

/**
 * Format error response
 * @param {string} message - Error message
 * @param {Array} errors - Validation errors
 * @returns {Object} Error response object
 */
const formatErrorResponse = (message, errors = null) => {
  const response = {
    success: false,
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  return response;
};

/**
 * Format success response
 * @param {string} message - Success message
 * @param {Object} data - Response data
 * @returns {Object} Success response object
 */
const formatSuccessResponse = (message, data = null) => {
  const response = {
    success: true,
    message,
  };

  if (data) {
    response.data = data;
  }

  return response;
};

/**
 * Compare priority values for sorting
 * @param {string} priority - Priority level
 * @returns {number} Priority order
 */
const getPriorityOrder = (priority) => {
  const priorityMap = {
    high: 0,
    medium: 1,
    low: 2,
  };
  return priorityMap[priority] || 3;
};

/**
 * Sort todos by priority custom order
 * @param {Array} todos - Todos array
 * @param {string} order - Sort order (asc or desc)
 * @returns {Array} Sorted todos
 */
const sortByPriority = (todos, order = 'desc') => {
  return todos.slice().sort((a, b) => {
    const aOrder = getPriorityOrder(a.priority);
    const bOrder = getPriorityOrder(b.priority);

    if (order === 'asc') {
      return aOrder - bOrder;
    }
    return bOrder - aOrder;
  });
};

/**
 * Check if a date is in valid ISO format
 * @param {string} dateString - Date string to validate
 * @returns {boolean} True if valid ISO date
 */
const isValidISODate = (dateString) => {
  const date = new Date(dateString);
  return date instanceof Date && !isNaN(date);
};

/**
 * Extract JWT token from Authorization header
 * @param {string} authHeader - Authorization header value
 * @returns {string|null} JWT token or null
 */
const extractTokenFromHeader = (authHeader) => {
  if (!authHeader) return null;
  const parts = authHeader.split(' ');
  if (parts.length === 2 && parts[0] === 'Bearer') {
    return parts[1];
  }
  return null;
};

/**
 * Mask email for privacy
 * @param {string} email - Email address
 * @returns {string} Masked email
 */
const maskEmail = (email) => {
  const [localPart, domain] = email.split('@');
  const maskedLocal = localPart[0] + '*'.repeat(localPart.length - 2) + localPart[localPart.length - 1];
  return `${maskedLocal}@${domain}`;
};

/**
 * Create custom error class
 */
class APIError extends Error {
  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'APIError';
  }
}

module.exports = {
  buildFilter,
  buildSort,
  calculatePagination,
  buildPaginationMetadata,
  formatErrorResponse,
  formatSuccessResponse,
  getPriorityOrder,
  sortByPriority,
  isValidISODate,
  extractTokenFromHeader,
  maskEmail,
  APIError,
};

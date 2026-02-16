const Joi = require('joi');

// Validation schema for creating a todo
const createTodoValidation = Joi.object({
  title: Joi.string().required().trim().min(1).max(500),
  description: Joi.string().allow('').trim().max(2000),
  priority: Joi.string().valid('low', 'medium', 'high').default('medium'),
  dueDate: Joi.date().optional(),
  tags: Joi.array().items(Joi.string().trim()).default([]),
});

// Validation schema for updating a todo
const updateTodoValidation = Joi.object({
  title: Joi.string().optional().trim().min(1).max(500),
  description: Joi.string().allow('').optional().trim().max(2000),
  completed: Joi.boolean().optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  dueDate: Joi.date().optional().allow(null),
  tags: Joi.array().items(Joi.string().trim()).optional(),
}).min(1);

// Validation schema for query parameters
const getTodoQueryValidation = Joi.object({
  // Pagination
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  
  // Filtering
  completed: Joi.boolean().optional(),
  priority: Joi.string().valid('low', 'medium', 'high').optional(),
  isArchived: Joi.boolean().optional(),
  status: Joi.string().valid('completed', 'pending').optional(),
  tags: Joi.string().optional(),
  
  // Date range filtering
  dueDateFrom: Joi.date().optional(),
  dueDateTo: Joi.date().optional(),
  
  // Sorting
  sortBy: Joi.string().valid('createdAt', 'dueDate', 'priority').default('createdAt'),
  sortOrder: Joi.string().valid('asc', 'desc').default('desc'),
  
  // Text search
  search: Joi.string().trim().optional(),
})
  .unknown(false)
  .custom((value) => {
    // Validate sortOrder with sortBy combination
    if (value.sortOrder && !['asc', 'desc'].includes(value.sortOrder)) {
      throw new Error('sortOrder must be either asc or desc');
    }
    return value;
  });

// Validation schema for user signup
const signupValidation = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .lowercase()
    .trim(),
  password: Joi.string()
    .required()
    .min(6)
    .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .messages({
      'string.pattern.base': 'Password must contain at least one lowercase letter, one uppercase letter, and one number',
    }),
  firstName: Joi.string().trim().optional(),
  lastName: Joi.string().trim().optional(),
});

// Validation schema for user login
const loginValidation = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .lowercase()
    .trim(),
  password: Joi.string().required(),
});

module.exports = {
  createTodoValidation,
  updateTodoValidation,
  getTodoQueryValidation,
  signupValidation,
  loginValidation,
};

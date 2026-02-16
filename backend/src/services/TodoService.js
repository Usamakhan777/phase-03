const Todo = require('../models/Todo');

class TodoService {
  // Create a new todo
  static async createTodo(userId, todoData) {
    const todo = new Todo({
      userId,
      ...todoData,
    });

    await todo.save();
    return todo;
  }

  // Get todos with filtering, sorting, and pagination
  static async getTodos(userId, queryParams) {
    const {
      page = 1,
      limit = 10,
      completed,
      priority,
      isArchived = false,
      status,
      tags,
      dueDateFrom,
      dueDateTo,
      sortBy = 'createdAt',
      sortOrder = 'desc',
      search,
    } = queryParams;

    // Build filter query
    const filter = { userId, isArchived };

    // Handle status filter (completed or pending)
    if (status) {
      filter.completed = status === 'completed';
    } else if (completed !== undefined) {
      filter.completed = completed;
    }

    // Add other filters
    if (priority) filter.priority = priority;
    if (tags) {
      const tagArray = tags.split(',').map((tag) => tag.trim());
      filter.tags = { $in: tagArray };
    }

    // Handle date range filtering
    if (dueDateFrom || dueDateTo) {
      filter.dueDate = {};
      if (dueDateFrom) filter.dueDate.$gte = new Date(dueDateFrom);
      if (dueDateTo) {
        const endDate = new Date(dueDateTo);
        endDate.setHours(23, 59, 59, 999);
        filter.dueDate.$lte = endDate;
      }
    }

    // Handle text search
    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort object
    const sortObj = {};
    const priorityOrder = { high: 0, medium: 1, low: 2 };

    if (sortBy === 'priority') {
      // Custom sorting by priority
      // Note: MongoDB doesn't support custom sorting directly,
      // so we'll fetch all and sort in JavaScript (or use aggregation pipeline)
      sortObj.priority = sortOrder === 'asc' ? 1 : -1;
    } else {
      sortObj[sortBy] = sortOrder === 'asc' ? 1 : -1;
    }

    // Calculate pagination
    const skip = (page - 1) * limit;

    // Execute query
    const [todos, totalCount] = await Promise.all([
      Todo.find(filter)
        .sort(sortObj)
        .skip(skip)
        .limit(limit),
      Todo.countDocuments(filter),
    ]);

    // Custom sorting for priority if needed
    if (sortBy === 'priority') {
      todos.sort((a, b) => {
        const aOrder = priorityOrder[a.priority];
        const bOrder = priorityOrder[b.priority];
        return sortOrder === 'asc' ? aOrder - bOrder : bOrder - aOrder;
      });
    }

    // Calculate pagination metadata
    const totalPages = Math.ceil(totalCount / limit);

    return {
      todos,
      pagination: {
        totalTodos: totalCount,
        currentPage: page,
        totalPages,
        limit,
      },
    };
  }

  // Get a single todo
  static async getTodoById(userId, todoId) {
    const todo = await Todo.findOne({
      _id: todoId,
      userId,
    });

    if (!todo) {
      const error = new Error('Todo not found');
      error.statusCode = 404;
      throw error;
    }

    return todo;
  }

  // Update a todo
  static async updateTodo(userId, todoId, updateData) {
    const todo = await Todo.findOne({
      _id: todoId,
      userId,
    });

    if (!todo) {
      const error = new Error('Todo not found');
      error.statusCode = 404;
      throw error;
    }

    // Update only allowed fields
    Object.assign(todo, updateData);
    await todo.save();

    return todo;
  }

  // Archive a todo (soft delete)
  static async archiveTodo(userId, todoId) {
    const todo = await Todo.findOne({
      _id: todoId,
      userId,
    });

    if (!todo) {
      const error = new Error('Todo not found');
      error.statusCode = 404;
      throw error;
    }

    todo.isArchived = true;
    await todo.save();

    return todo;
  }

  // Restore an archived todo
  static async restoreTodo(userId, todoId) {
    const todo = await Todo.findOne({
      _id: todoId,
      userId,
      isArchived: true,
    });

    if (!todo) {
      const error = new Error('Archived todo not found');
      error.statusCode = 404;
      throw error;
    }

    todo.isArchived = false;
    await todo.save();

    return todo;
  }

  // Permanently delete a todo
  static async deleteTodoPermanently(userId, todoId) {
    const result = await Todo.deleteOne({
      _id: todoId,
      userId,
    });

    if (result.deletedCount === 0) {
      const error = new Error('Todo not found');
      error.statusCode = 404;
      throw error;
    }

    return { message: 'Todo deleted permanently' };
  }

  // Get archived todos
  static async getArchivedTodos(userId, page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [todos, totalCount] = await Promise.all([
      Todo.find({
        userId,
        isArchived: true,
      })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit),
      Todo.countDocuments({
        userId,
        isArchived: true,
      }),
    ]);

    const totalPages = Math.ceil(totalCount / limit);

    return {
      todos,
      pagination: {
        totalTodos: totalCount,
        currentPage: page,
        totalPages,
        limit,
      },
    };
  }

  // Delete all archived todos permanently
  static async deleteAllArchivedTodos(userId) {
    const result = await Todo.deleteMany({
      userId,
      isArchived: true,
    });

    return {
      message: `${result.deletedCount} archived todo(s) deleted permanently`,
      deletedCount: result.deletedCount,
    };
  }
}

module.exports = TodoService;

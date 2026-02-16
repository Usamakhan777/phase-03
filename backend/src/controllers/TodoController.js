const TodoService = require('../services/TodoService');

class TodoController {
  // Create a new todo
  static async createTodo(req, res, next) {
    try {
      const todo = await TodoService.createTodo(req.userId, req.body);

      return res.status(201).json({
        success: true,
        message: 'Todo created successfully',
        data: {
          todo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Get all todos with filtering, sorting, and pagination
  static async getTodos(req, res, next) {
    try {
      const result = await TodoService.getTodos(req.userId, req.query);

      return res.status(200).json({
        success: true,
        message: 'Todos fetched successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get a single todo
  static async getTodoById(req, res, next) {
    try {
      const todo = await TodoService.getTodoById(req.userId, req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Todo fetched successfully',
        data: {
          todo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Update a todo
  static async updateTodo(req, res, next) {
    try {
      const todo = await TodoService.updateTodo(req.userId, req.params.id, req.body);

      return res.status(200).json({
        success: true,
        message: 'Todo updated successfully',
        data: {
          todo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Archive a todo (soft delete)
  static async archiveTodo(req, res, next) {
    try {
      const todo = await TodoService.archiveTodo(req.userId, req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Todo archived successfully',
        data: {
          todo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Restore an archived todo
  static async restoreTodo(req, res, next) {
    try {
      const todo = await TodoService.restoreTodo(req.userId, req.params.id);

      return res.status(200).json({
        success: true,
        message: 'Todo restored successfully',
        data: {
          todo,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Permanently delete a todo
  static async deleteTodo(req, res, next) {
    try {
      const result = await TodoService.deleteTodoPermanently(req.userId, req.params.id);

      return res.status(200).json({
        success: true,
        message: result.message,
      });
    } catch (error) {
      next(error);
    }
  }

  // Get archived todos
  static async getArchivedTodos(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await TodoService.getArchivedTodos(req.userId, page, limit);

      return res.status(200).json({
        success: true,
        message: 'Archived todos fetched successfully',
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  // Delete all archived todos permanently
  static async deleteAllArchivedTodos(req, res, next) {
    try {
      const result = await TodoService.deleteAllArchivedTodos(req.userId);

      return res.status(200).json({
        success: true,
        message: result.message,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = TodoController;

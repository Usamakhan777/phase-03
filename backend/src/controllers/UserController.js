const UserService = require('../services/UserService');

class UserController {
  // User signup
  static async signup(req, res, next) {
    try {
      const user = await UserService.createUser(req.body);
      const token = UserService.generateToken(user._id);

      return res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // User login
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;
      const user = await UserService.authenticateUser(email, password);
      const token = UserService.generateToken(user._id);

      return res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  // Get current user
  static async getMe(req, res, next) {
    try {
      const user = await UserService.getUserById(req.userId);

      return res.status(200).json({
        success: true,
        message: 'User fetched successfully',
        data: {
          user: user.toJSON(),
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = UserController;

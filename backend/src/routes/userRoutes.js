const express = require('express');
const UserController = require('../controllers/UserController');
const { validateBody } = require('../middleware/validation');
const { authenticate } = require('../middleware/auth');
const { signupValidation, loginValidation } = require('../validators');

const router = express.Router();

// Public routes
router.post('/signup', validateBody(signupValidation), UserController.signup);
router.post('/login', validateBody(loginValidation), UserController.login);

// Protected routes
router.get('/me', authenticate, UserController.getMe);

module.exports = router;

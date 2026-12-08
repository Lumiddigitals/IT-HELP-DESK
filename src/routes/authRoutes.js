
// Import Express to create authentication routes
import express from "express";

// Import authentication controllers for registration and login
import {
    registerController,
    loginController
} from "../controllers/authController.js";

// Import middleware to validate incoming requests
import { validateRequest } from "../middleware/authMiddleware.js";

// Import registration and login validation rules
import {
    validateRegistration,
    validateLogin
} from "../validators/authValidator.js";

// Create an Express router for authentication endpoints
const router = express.Router();

// Register a new user account after validating the submitted information
router.post(
    "/register",
    validateRegistration,
    validateRequest,
    registerController
);

// Authenticate an existing user and issue a JWT token
router.post(
    "/login",
    validateLogin,
    validateRequest,
    loginController
);

// Export the authentication router for use in the main application
export default router;

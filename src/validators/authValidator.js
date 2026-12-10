// Import body to validate incoming authentication request fields
import { body } from "express-validator";

// Define validation rules for user registration
const validateRegistration = [

    // Ensure the user's full name is provided
    body("fullName")
        .trim()
        .notEmpty()
        .withMessage("Full name is required")
        .isLength({ min: 3, max: 100 })
        .withMessage("Full name must be between 3 and 100 characters"),

    // Ensure the email address has a valid format
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email address")
        .normalizeEmail(),

    // Ensure the password meets the minimum security requirement
    body("password")
        .notEmpty()
        .withMessage("Password is required")
        .isLength({ min: 8 })
        .withMessage("Password must contain at least 8 characters")
];

// Define validation rules for user login
const validateLogin = [

    // Ensure an email address is provided
    body("email")
        .trim()
        .notEmpty()
        .withMessage("Email is required")
        .isEmail()
        .withMessage("Please provide a valid email address")
        .normalizeEmail(),

    // Ensure a password is provided
    body("password")
        .notEmpty()
        .withMessage("Password is required")
];

// Export validation rules using the names expected by authentication routes
export {
    validateRegistration,
    validateLogin
};
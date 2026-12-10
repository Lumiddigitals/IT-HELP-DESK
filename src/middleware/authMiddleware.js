
// Import validationResult to collect errors from express-validator
import { validationResult } from "express-validator";

// Import jsonwebtoken to verify authentication tokens
import jwt from "jsonwebtoken";

// Import the User model to retrieve authenticated user accounts
import User from "../models/user.js";

// Checks incoming requests for validation errors
const validateRequest = (req, res, next) => {
    // Collect validation errors from the request
    const errors = validationResult(req);

    // Stop the request if validation errors exist
    if (!errors.isEmpty()) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: errors.array()
        });
    }

    // Continue if validation passes
    next();
};

// Protects routes by checking whether a valid authentication token exists
const protect = async (req, res, next) => {
    // Read the authorization header
    const authHeader = req.headers.authorization;

    // Reject requests without a properly formatted Bearer token
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
            success: false,
            message: "Authentication required. Please provide a valid token."
        });
    }

    // Extract the JWT from the authorization header
    const token = authHeader.split(" ")[1];

    // Declare a variable to hold the verified token information
    let decoded;

    try {

// Ensure the JWT secret exists before verifying authentication tokens
if (!process.env.JWT_SECRET) {

    // Create an error for the missing server configuration
    const error = new Error("JWT_SECRET is not configured");

    // Assign HTTP 500 because the problem is on the server
    error.statusCode = 500;

    // Forward the error to centralized error handling
    return next(error);
}

        // Verify the token using the application's secret key
        decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (error) {
        // Reject requests containing invalid or expired tokens
        return res.status(401).json({
            success: false,
            message: "Invalid or expired authentication token"
        });
    }

   // Retrieve the authenticated user's account from MongoDB
let user;

try {
    // Retrieve the authenticated user's account without exposing the password hash
user = await User.findById(decoded.userId).select("-password");
} catch (error) {
    // Forward unexpected database errors to centralized error handling
    return next(error);
}


// Reject the request if the account no longer exists
if (!user) {
    return res.status(401).json({
        success: false,
        message: "User account no longer exists"
    });
}


// Prevent deactivated users from accessing protected resources
if (!user.isActive) {
    return res.status(403).json({
        success: false,
        message: "Your account has been deactivated"
    });
}

// Attach the authenticated user's information to the request
req.user = user;

// Allow the request to continue to the next middleware or controller
next();

};


// Restricts access to users with specific roles
const authorizeRoles = (...allowedRoles) => {

    // Check whether the authenticated user's role is permitted
    return (req, res, next) => {

        // Reject users whose role is not included in the allowed roles
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                message: "You do not have permission to perform this action"
            });
        }

        // Allow the request to continue when the role is permitted
        next();
    };
};


// Export validation, authentication, and authorization middleware
export {
    validateRequest,
    protect,
    authorizeRoles
};
import { registerUser, loginUser } from "../services/authService.js";

// Handles incoming user registration requests
const registerController = async (req, res, next) => {
    try {
        // Ensure the login request contains the required credentials
if (!req.body || !req.body.email || !req.body.password) {

    // Create an error for missing login information
    const error = new Error("Email and password are required");

    // Assign HTTP 400 because the request is incomplete
    error.statusCode = 400;

    // Forward the error to centralized error handling
    throw error;
}
        // Pass the registration data to the authentication service
        const newUser = await registerUser(req.body);

        // Return a successful response when registration is completed
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: {
                user: newUser
            }
        });
    } catch (error) {
        // Forward errors to the centralized error-handling middleware
        next(error);
    }
};


// Handles incoming user login requests
const loginController = async (req, res, next) => {
    try {
        // Pass the supplied email and password to the login service
        const result = await loginUser(req.body.email, req.body.password);

        // Return the authentication token and user information
        return res.status(200).json({
            success: true,
            message: "Login successful",
            data: {
                token: result.token,
                user: result.user
            }
        });
    } catch (error) {
        // Forward errors to the centralized error-handling middleware
        next(error);
    }
};


// Export authentication controllers for use in application routes
export {
    registerController,
    loginController
};
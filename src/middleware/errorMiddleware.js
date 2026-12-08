// Centralized middleware for handling application errors
const errorHandler = (err, req, res, next) => {

    // Log the actual error for developers to investigate
    console.error(err);

    // Use the supplied status code or default to 500
    const statusCode = err.statusCode || 500;

    // Return a safe, generic message for unexpected server errors
    const message = statusCode >= 500
        ? "Internal server error"
        : err.message || "Request failed";

    // Send a consistent JSON error response to the client
    res.status(statusCode).json({
        success: false,
        message
    });
};

// Export the error handler for use in the main application
export default errorHandler;
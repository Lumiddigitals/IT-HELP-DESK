
// Centralized middleware for handling application errors
const errorHandler = (err, req, res, next) => {

    // Log the actual error for developers to investigate
    console.error(err);

    // Start with the status code supplied by the application
    let statusCode = err.statusCode || 500;

    // Start with the error message supplied by the application
    let message = err.message || "Request failed";

    // Handle duplicate values, such as an email that already exists
    if (err.code === 11000) {
        statusCode = 409;
        message = "A record with this value already exists";
    }

    // Handle invalid MongoDB document IDs
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid resource ID";
    }

    // Hide internal technical details for unexpected server errors
    if (statusCode >= 500) {
        message = "Internal server error";
    }

    // Send a consistent JSON error response to the client
    res.status(statusCode).json({
        success: false,
        message
    });
};

// Export the error handler for use in the main application
export default errorHandler;

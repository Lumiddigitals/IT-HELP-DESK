
// Load environment variables from the .env file
import "dotenv/config";

// Import Express to create the application server
import express from "express";

// Import application routes
import ticketRoutes from "./routes/ticketRoutes.js";
import authRoutes from "./routes/authRoutes.js";

// Import the MongoDB connection function
import connectDB from "./config/database.js";

// Import centralized error handling middleware
import errorHandler from "./middleware/errorMiddleware.js";

// Create the Express application
const app = express();

// Define the server port
const PORT = process.env.PORT || 3000;

// Parse incoming JSON request bodies
app.use(express.json());

// Register ticket-related API routes
app.use("/api/v1/tickets", ticketRoutes);

// Register authentication API routes
app.use("/api/v1/auth", authRoutes);

// Handle requests to API endpoints that do not exist
app.use((req, res, next) => {

    // Create a 404 error for an unknown endpoint
    const error = new Error(`Route not found: ${req.originalUrl}`);

    // Assign the HTTP 404 status code
    error.statusCode = 404;

    // Pass the error to the centralized error handler
    next(error);
});

// Register centralized error handling after all API routes
app.use(errorHandler);

// Start the application after connecting to MongoDB
const startServer = async () => {
    try {
        // Establish the MongoDB database connection
        await connectDB();

        // Start listening for incoming HTTP requests
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });

    } catch (error) {
        // Log startup errors and stop the application
        console.error("Failed to start server:", error.message);
        process.exit(1);
    }
};

// Execute the server startup function
startServer();

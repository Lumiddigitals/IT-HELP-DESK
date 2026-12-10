
// Import Mongoose to establish a connection to MongoDB
import mongoose from "mongoose";

// Define the function responsible for connecting to the database
const connectDB = async () => {
    try {
        // Check whether the MongoDB connection string is configured
        if (!process.env.MONGODB_URI) {
            throw new Error("MONGODB_URI is not defined in environment variables");
        }

        // Establish a connection to the MongoDB database
        await mongoose.connect(process.env.MONGODB_URI);

        // Confirm that the database connection was successful
        console.log("MongoDB connected successfully");

    } catch (error) {
        // Log the database connection error for developers
        console.error("MongoDB connection failed:", error.message);

        // Stop the application when the database connection fails
        process.exit(1);
    }
};

// Export the database connection function
export default connectDB;

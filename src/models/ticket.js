
// Import Mongoose to define the ticket database schema and model
import mongoose from "mongoose";

// Define the structure and validation rules for support tickets
const ticketSchema = new mongoose.Schema(
    {
        // Store a short title describing the reported IT problem
        title: {
            type: String,
            required: true,
            trim: true
        },

        // Store detailed information about the reported problem
        description: {
            type: String,
            required: true,
            trim: true
        },

        // Identify the category of IT problem reported
        category: {
            type: String,
            required: true,
            enum: [
                "hardware",
                "software",
                "network",
                "account_access",
                "other"
            ]
        },

        // Define the urgency level of the reported IT problem
        priority: {
            type: String,
            required: true,
            enum: ["low", "medium", "high", "critical"],
            default: "medium"
        },

        // Track the current stage of the ticket resolution process
        status: {
            type: String,
            required: true,
            enum: [
                "open",
                "assigned",
                "in_progress",
                "resolved",
                "closed"
            ],
            default: "open"
        },

        // Reference the employee account that created the ticket
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        // Reference the support staff member assigned to handle the ticket
        assignedTo: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        }
    },
    {
        // Automatically record when tickets are created and updated
        timestamps: true
    }
);

// Create the Ticket model using the defined schema
const Ticket = mongoose.model("Ticket", ticketSchema);

// Export the model for use in controllers and services
export default Ticket;

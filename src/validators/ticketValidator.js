
 // Import body to validate fields submitted in request bodies
import { body } from "express-validator";

// Define validation rules for creating a support ticket
const validateCreateTicket = [

    // Ensure the ticket title is provided and has an acceptable length
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Ticket title is required")
        .isLength({ min: 5, max: 120 })
        .withMessage("Ticket title must be between 5 and 120 characters"),

    // Ensure the ticket description is provided and sufficiently detailed
    body("description")
        .trim()
        .notEmpty()
        .withMessage("Ticket description is required")
        .isLength({ min: 10, max: 2000 })
        .withMessage("Description must be between 10 and 2000 characters"),

    // Allow only the supported IT problem categories
    body("category")
        .trim()
        .notEmpty()
        .withMessage("Ticket category is required")
        .isIn(["hardware", "software", "network", "account_access", "other"])
        .withMessage("Invalid ticket category")
];

// Define validation rules for updating an existing support ticket
const validateUpdateTicket = [

    // Validate the title only when it is included in the request
    body("title")
        .optional()
        .trim()
        .isLength({ min: 5, max: 120 })
        .withMessage("Ticket title must be between 5 and 120 characters"),

    // Validate the description only when it is included in the request
    body("description")
        .optional()
        .trim()
        .isLength({ min: 10, max: 2000 })
        .withMessage("Description must be between 10 and 2000 characters"),

    // Validate the category only when it is included in the request
    body("category")
        .optional()
        .trim()
        .isIn(["hardware", "software", "network", "account_access", "other"])
        .withMessage("Invalid ticket category"),

    // Ensure at least one permitted field is submitted
    body().custom((value, { req }) => {

        // Define the fields permitted for general ticket updates
        const allowedFields = ["title", "description", "category"];

        // Check whether at least one permitted field was submitted
        const hasUpdateField = allowedFields.some(
            (field) => req.body[field] !== undefined
        );

        // Reject requests without a permitted update field
        if (!hasUpdateField) {
            throw new Error("At least one valid field must be provided");
        }

        // Allow the request when a permitted field exists
        return true;
    }),

    // Reject fields that are not permitted in general ticket updates
    body().custom((value, { req }) => {

        // Define all fields allowed through the general update endpoint
        const allowedFields = ["title", "description", "category"];

        // Find fields that are not included in the permitted list
        const restrictedFields = Object.keys(req.body).filter(
            (field) => !allowedFields.includes(field)
        );

        // Reject the request if restricted fields are submitted
        if (restrictedFields.length > 0) {
            throw new Error(
                "One or more fields cannot be updated through this endpoint"
            );
        }

        // Allow the request when all submitted fields are permitted
        return true;
    })
];

// Define validation rules for updating ticket status
const validateTicketStatus = [

    // Ensure the requested status is provided and valid
    body("status")
        .trim()
        .notEmpty()
        .withMessage("Ticket status is required")
        .isIn(["open", "assigned", "in_progress", "resolved", "closed"])
        .withMessage("Invalid ticket status")
];

// Export all ticket validation rules for use in routes
export {
    validateCreateTicket,
    validateUpdateTicket,
    validateTicketStatus
};

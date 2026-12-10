
// Import Express to create and manage ticket routes
import express from "express";

// Import body to validate ticket assignment request data
import { body } from "express-validator";

// Import authentication, authorization, and request validation middleware
import {
    protect,
    authorizeRoles,
    validateRequest
} from "../middleware/authMiddleware.js";

// Import controllers responsible for managing support tickets
import {
    createTicketController,
    getAllTicketsController,
    getTicketByIdController,
    updateTicketController,
    assignTicketController,
    updateTicketStatusController
} from "../controllers/ticketcontroller.js";

// Import validation rules for ticket creation, updates, and status changes
import {
    validateCreateTicket,
    validateUpdateTicket,
    validateTicketStatus
} from "../validators/ticketValidator.js";

// Validate the support staff ID supplied during ticket assignment
const validateTicketAssignment = [
    body("supportUserId")
        .trim()
        .notEmpty()
        .withMessage("Support user ID is required")
        .isMongoId()
        .withMessage("A valid support user ID is required")
];

// Create an Express router for ticket-related endpoints
const router = express.Router();

// Create a new ticket after authentication and request validation
router.post(
    "/",
    protect,
    validateCreateTicket,
    validateRequest,
    createTicketController
);

// Retrieve all tickets accessible to the authenticated user
router.get(
    "/",
    protect,
    getAllTicketsController
);

// Retrieve one ticket accessible to the authenticated user
router.get(
    "/:id",
    protect,
    getTicketByIdController
);

// Update permitted ticket information after authentication and validation
router.patch(
    "/:id",
    protect,
    validateUpdateTicket,
    validateRequest,
    updateTicketController
);

// Allow only administrators to assign tickets to support staff
router.patch(
    "/:id/assign",
    protect,
    authorizeRoles("admin"),
    validateTicketAssignment,
    validateRequest,
    assignTicketController
);

// Allow support staff and administrators to update ticket status
router.patch(
    "/:id/status",
    protect,
    authorizeRoles("support", "admin"),
    validateTicketStatus,
    validateRequest,
    updateTicketStatusController
);

// Export the router for registration in the main Express application
export default router;

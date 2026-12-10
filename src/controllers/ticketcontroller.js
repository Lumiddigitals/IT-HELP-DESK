
// Import ticket services for creating, retrieving, updating, and assigning tickets
import {
    createTicket,
    getAllTickets,
    getTicketById,
    updateTicket,
    assignTicket,
    updateTicketStatus
} from "../services/ticketService.js";

// Handles incoming requests to create support tickets
const createTicketController = async (req, res, next) => {

    // Handle ticket creation and unexpected errors
    try {

        // Pass ticket information and authenticated user ID to the service
        const ticket = await createTicket(req.body, req.user._id);

        // Return the newly created ticket with HTTP 201 Created
        return res.status(201).json({
            success: true,
            message: "Ticket created successfully",
            data: { ticket }
        });

    } catch (error) {

        // Forward unexpected errors to the centralized error handler
        next(error);
    }
};

// Handles requests to retrieve a single accessible support ticket
const getTicketByIdController = async (req, res, next) => {

    // Handle ticket retrieval and unexpected errors
    try {

        // Retrieve the ticket using its ID and authenticated user's information
        const ticket = await getTicketById(req.params.id, req.user);

        // Return 404 if the ticket does not exist or the user cannot access it
        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        // Return the requested ticket with HTTP 200 OK
        return res.status(200).json({
            success: true,
            message: "Ticket retrieved successfully",
            data: { ticket }
        });

    } catch (error) {

        // Forward unexpected errors to centralized error handling
        next(error);
    }
};

// Handles requests to retrieve tickets accessible to the authenticated user
const getAllTicketsController = async (req, res, next) => {

    // Handle ticket retrieval and unexpected errors
    try {

        // Retrieve tickets based on the authenticated user's role and ID
        const tickets = await getAllTickets(req.user);

        // Return the retrieved tickets with a successful HTTP response
        return res.status(200).json({
            success: true,
            message: "Tickets retrieved successfully",
            results: tickets.length,
            data: { tickets }
        });

    } catch (error) {

        // Forward unexpected errors to centralized error handling
        next(error);
    }
};

// Handles requests to update an existing support ticket
const updateTicketController = async (req, res, next) => {

    // Handle ticket updates and unexpected errors
    try {

        // Update the ticket using its ID, submitted data, and authenticated user
        const ticket = await updateTicket(
            req.params.id,
            req.body,
            req.user
        );

        // Return 404 if the ticket does not exist or the user cannot access it
        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        // Return the updated ticket with HTTP 200 OK
        return res.status(200).json({
            success: true,
            message: "Ticket updated successfully",
            data: { ticket }
        });

    } catch (error) {

        // Forward errors to the centralized error handler
        next(error);
    }
};

// Handles administrator requests to assign tickets to support staff
const assignTicketController = async (req, res, next) => {

    // Handle ticket assignment and forward unexpected errors
    try {

        // Ensure the administrator supplied the support staff user ID
        if (!req.body.supportUserId) {

            // Create an error for the missing assignment information
            const error = new Error("Support user ID is required");

            // Set HTTP 400 because the request is incomplete
            error.statusCode = 400;

            // Forward the error to centralized error handling
            throw error;
        }

        // Assign the requested ticket to the selected support staff member
        const ticket = await assignTicket(
            req.params.id,
            req.body.supportUserId
        );

        // Return 404 if the requested ticket does not exist
        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        // Return the successfully assigned ticket
        return res.status(200).json({
            success: true,
            message: "Ticket assigned successfully",
            data: { ticket }
        });

    } catch (error) {

        // Forward errors to centralized error handling middleware
        next(error);
    }
};

// Handles requests to update the status of a support ticket
const updateTicketStatusController = async (req, res, next) => {

    // Handle ticket status updates and unexpected errors
    try {

        // Update the ticket using its ID, requested status, and authenticated user
        const ticket = await updateTicketStatus(
            req.params.id,
            req.body.status,
            req.user
        );

        // Return 404 if the requested ticket does not exist
        if (!ticket) {
            return res.status(404).json({
                success: false,
                message: "Ticket not found"
            });
        }

        // Return the updated ticket
        return res.status(200).json({
            success: true,
            message: "Ticket status updated successfully",
            data: { ticket }
        });

    } catch (error) {

        // Forward errors to centralized error handling
        next(error);
    }
};

// Export ticket controllers for use in application routes
export {
    createTicketController,
    getAllTicketsController,
    getTicketByIdController,
    updateTicketController,
    assignTicketController,
    updateTicketStatusController
};


// Import the Ticket model for creating and managing ticket records
import Ticket from "../models/ticket.js";

// Import the User model to verify support staff accounts
import User from "../models/user.js";

// Creates a new support ticket using approved employee-submitted fields
const createTicket = async (ticketData, userId) => {

    // Create a ticket using only fields employees are permitted to submit
    const ticket = await Ticket.create({
        title: ticketData.title,
        description: ticketData.description,
        category: ticketData.category,

        // Assign the authenticated user's ID as the ticket creator
        createdBy: userId
    });

    // Return the newly created ticket document
    return ticket;
};

// Retrieves support tickets according to the authenticated user's role
const getAllTickets = async (user) => {

    // Start with an empty query for determining which tickets the user can access
    let query = {};

    // Allow employees to retrieve only tickets they created
    if (user.role === "employee") {
        query = {
            createdBy: user._id
        };
    }

    // Allow support staff to retrieve only tickets assigned to them
    else if (user.role === "support") {
        query = {
            assignedTo: user._id
        };
    }

    // Allow administrators to retrieve all support tickets
    else if (user.role === "admin") {
        query = {};
    }

    // Reject accounts with roles that are not authorized to retrieve tickets
    else {
        const error = new Error("You are not authorized to view tickets");
        error.statusCode = 403;
        throw error;
    }

    // Retrieve matching tickets and display the newest tickets first
    const tickets = await Ticket.find(query).sort({ createdAt: -1 });

    // Return the retrieved tickets
    return tickets;
};

// Retrieves a single ticket if the authenticated user has permission to access it
const getTicketById = async (ticketId, user) => {

    // Start with a query containing the requested ticket ID
    let query = {
        _id: ticketId
    };

    // Allow employees to retrieve only tickets they created
    if (user.role === "employee") {
        query.createdBy = user._id;
    }

    // Allow support staff to retrieve only tickets assigned to them
    else if (user.role === "support") {
        query.assignedTo = user._id;
    }

    // Allow administrators to retrieve any ticket
    else if (user.role !== "admin") {
        const error = new Error("You are not authorized to view this ticket");
        error.statusCode = 403;
        throw error;
    }

    // Find the ticket matching both its ID and the user's access permissions
    const ticket = await Ticket.findOne(query);

    // Return the ticket or null if no accessible ticket exists
    return ticket;
};

// Updates an existing support ticket based on the user's permissions
const updateTicket = async (ticketId, updateData, user) => {

    // Prepare a database query using the requested ticket ID
    let query = {
        _id: ticketId
    };

    // Allow employees to update only tickets they created
    if (user.role === "employee") {
        query.createdBy = user._id;
    }

    // Allow support staff to update only tickets assigned to them
    else if (user.role === "support") {
        query.assignedTo = user._id;
    }

    // Allow administrators to update any existing ticket
    else if (user.role !== "admin") {
        const error = new Error("You are not authorized to update tickets");
        error.statusCode = 403;
        throw error;
    }

    // Retrieve a ticket only if it matches the user's access permissions
    const ticket = await Ticket.findOne(query);

    // Return null if the ticket does not exist or the user cannot access it
    if (!ticket) {
        return null;
    }

    // Restrict employees to updating tickets that are still open
    if (user.role === "employee" && ticket.status !== "open") {
        const error = new Error(
            "Only open tickets can be updated by employees"
        );
        error.statusCode = 403;
        throw error;
    }

    // Define the fields permitted through the general ticket update endpoint
    const allowedFields = ["title", "description", "category"];

    // Identify submitted fields that are not permitted
    const restrictedFields = Object.keys(updateData).filter(
        (field) => !allowedFields.includes(field)
    );

    // Reject requests containing restricted fields
    if (restrictedFields.length > 0) {
        const error = new Error(
            `You cannot update these fields: ${restrictedFields.join(", ")}`
        );

        // Set the HTTP status code for invalid update input
        error.statusCode = 400;

        throw error;
    }

    // Apply only the permitted fields to the ticket
    allowedFields.forEach((field) => {
        if (updateData[field] !== undefined) {
            ticket[field] = updateData[field];
        }
    });

    // Save the permitted changes to the database
    await ticket.save();

    // Return the updated ticket document
    return ticket;
};

// Assigns an existing support ticket to an active support staff member
const assignTicket = async (ticketId, supportUserId) => {

    // Find the ticket that the administrator wants to assign
    const ticket = await Ticket.findById(ticketId);

    // Return null if the requested ticket does not exist
    if (!ticket) {
        return null;
    }

    // Find the selected user and verify their account is active
    const supportUser = await User.findOne({
        _id: supportUserId,
        role: "support",
        isActive: true
    });

    // Reject assignment if the selected user is not active support staff
    if (!supportUser) {
        const error = new Error(
            "Assigned user must be an active support staff member"
        );
        error.statusCode = 400;
        throw error;
    }

    // Store the support staff member's ID on the ticket
    ticket.assignedTo = supportUser._id;

    // Change the ticket status to assigned
    ticket.status = "assigned";

    // Save the assignment changes to MongoDB
    await ticket.save();

    // Return the updated ticket
    return ticket;
};


// Updates the status of a ticket based on the user's role and permissions
const updateTicketStatus = async (ticketId, newStatus, user) => {

    // Find the ticket using its ID
    const ticket = await Ticket.findById(ticketId);

    // Return null if the ticket does not exist
    if (!ticket) {
        return null;
    }

    // Allow support staff to update only tickets assigned to them
    if (
        user.role === "support" &&
        ticket.assignedTo?.toString() !== user._id.toString()
    ) {
        const error = new Error("You can only update tickets assigned to you");
        error.statusCode = 403;
        throw error;
    }

    // Allow administrators to update any ticket
    else if (user.role !== "support" && user.role !== "admin") {
        const error = new Error("You are not authorized to update ticket status");
        error.statusCode = 403;
        throw error;
    }

    // Update the ticket's status
    ticket.status = newStatus;

    // Save the updated ticket in MongoDB
    await ticket.save();

    // Return the updated ticket
    return ticket;
};


// Export ticket services for use in application controllers
export {
    createTicket,
    getAllTickets,
    getTicketById,
    updateTicket,
    assignTicket,
    updateTicketStatus
};
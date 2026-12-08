// Import jsonwebtoken to verify authentication tokens
import jwt from "jsonwebtoken";
// Import the User model to retrieve authenticated user information
import User from "../models/user.js";


// Middleware responsible for authenticating incoming requests
const authenticate = async (req, res, next) => {

    // Authentication logic will be added here

};


// Read the Authorization header from the incoming request
const authHeader = req.headers.authorization;

// Reject the request if the Authorization header is missing
if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
        success: false,
        message: "Authentication token is required"
    });
}

// Extract the token by removing the Bearer prefix
const token = authHeader.split(" ")[1];



// Verify the token using the secret key stored in environment variables
let decoded;

try {
    // Validate the token signature and expiration date
    decoded = jwt.verify(token, process.env.JWT_SECRET);

} catch (error) {
    // Reject invalid, malformed, or expired authentication tokens
    return res.status(401).json({
        success: false,
        message: "Invalid or expired authentication token"
    });
}


// Find the user account using the ID stored inside the verified token
const user = await User.findById(decoded.userId);

// Reject the request if the account no longer exists
if (!user) {
    return res.status(401).json({
        success: false,
        message: "User account not found"
    });
}

import bcrypt from "bcrypt";
import User from "../models/user.js";
import jwt from "jsonwebtoken";

// Hashes a user's password before it is stored in the database
const hashPassword = async (password) => {
    const saltRounds = 12;

    const hashedPassword = await bcrypt.hash(password, saltRounds);

    return hashedPassword;
};

// Compares a user's entered password with the hashed password stored in the database
const comparePassword = async (password, hashedPassword) => {
    const isMatch = await bcrypt.compare(password, hashedPassword);

    return isMatch;
};

// Creates a conflict error when an email address is already registered
const createDuplicateEmailError = () => {
    const error = new Error("Email is already registered");

    // Assign HTTP 409 to identify this as a registration conflict
    error.statusCode = 409;

    return error;
};

// Registers a new user account and securely stores their information
const registerUser = async (userData) => {

  // Extract the approved registration information from the request
const { fullName, email, password } = userData;

// Normalize the email address to prevent case-related duplicates
const normalizedEmail = email.trim().toLowerCase();

    // Check whether a user with this normalized email already exists
const existingUser = await User.findOne({ email: normalizedEmail });

   // Stop registration when the email address already exists
if (existingUser) {
    throw createDuplicateEmailError();
}

    // Hash the user's password before saving it
    const hashedPassword = await hashPassword(password);

    // Create a new user account while handling duplicate email errors
let newUser;

try {
    // Save the new user account in MongoDB
    newUser = await User.create({
        fullName,
        email: normalizedEmail,
        password: hashedPassword
    });
} catch (error) {
    // Handle MongoDB duplicate key errors
if (error.code === 11000) {
    throw createDuplicateEmailError();
}

    // Forward any other database error
    throw error;
}

    // Convert the Mongoose document into a regular JavaScript object
const userObject = newUser.toObject();

// Remove the password hash before returning user information
const { password: _, ...safeUser } = userObject;

// Return user information without the password
return safeUser;
};


// Authenticates a user using their email address and password
const loginUser = async (email, password) => {

    // Normalize the email address to avoid case-related login problems
    const normalizedEmail = email.trim().toLowerCase();

    // Search MongoDB for an account with the supplied email address
    const user = await User.findOne({ email: normalizedEmail });

    // Reject the login if no account matches the supplied email address
    if (!user) {
        const error = new Error("Invalid email or password");

        // Use HTTP 401 because the login credentials are not valid
        error.statusCode = 401;

        throw error;
    }

    // Prevent deactivated accounts from logging in
    if (!user.isActive) {
        const error = new Error("Your account has been deactivated");

        // Use HTTP 403 because the account is not permitted to log in
        error.statusCode = 403;

        throw error;
    }


// Compare the password entered during login with the stored password hash
const isPasswordCorrect = await comparePassword(password, user.password);

// Reject the login if the password does not match
if (!isPasswordCorrect) {
    const error = new Error("Invalid email or password");

    // Use HTTP 401 because the supplied credentials are incorrect
    error.statusCode = 401;

    throw error;
}



// Ensure the JWT secret is configured before generating a token
if (!process.env.JWT_SECRET) {

    // Create an error when the JWT secret is missing
    const error = new Error("JWT_SECRET is not configured");

    // Assign HTTP 500 because this is a server configuration problem
    error.statusCode = 500;

    // Stop token generation when the secret is unavailable
    throw error;
}


// Generate a signed authentication token for the logged-in user
const token = jwt.sign(
    {
        userId: user._id,
        role: user.role
    },
    process.env.JWT_SECRET,
    {
        expiresIn: process.env.JWT_EXPIRES_IN || "1d"
    }
);

// Convert the Mongoose user document into a regular JavaScript object
const userObject = user.toObject();

// Remove the password hash before returning user information
const { password: _, ...safeUser } = userObject;

// Return the authentication token and safe user information
return {
    token,
    user: safeUser
};


};



// Export authentication service functions for use by controllers
export {
    hashPassword,
    comparePassword,
    registerUser,
    loginUser
};

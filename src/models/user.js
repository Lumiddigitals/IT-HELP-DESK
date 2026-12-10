import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        fullName: {
            type: String,
            required: true,
            trim: true
        },
// Define the email field and its validation rules
email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,

    // Reject email addresses that do not follow a valid format
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email address"]
},


        password: {
            type: String,
            required: true,
            minlength: 8
        },

        role: {
            type: String,
            enum: ["employee", "support", "admin"],
            default: "employee"
        },

        isActive: {
            type: Boolean,
            default: true
        }

        
    },
    {
        timestamps: true
    }
    
);

const User = mongoose.model("User", userSchema);

export default User;
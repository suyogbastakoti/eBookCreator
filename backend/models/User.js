
import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true
    },

    password: {
        type: String,
        select: false
    },

    //select: false prevents Mongoose from returning the password hash in ordinary queries.
    
    googleId: {
        type: String,
        default: null
    },

    avatar: {
        type: String,
        default: ""
    },

    authProvider: {
        type: String,
        enum: ["local", "google"],
        default: "local"
    },

    subscription: {
        plan: {
            type: String,
            enum: ["free", "premium"],
            default: "free"
        },
        status: {
            type: String,
            default: "inactive"
        }
    }

}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;

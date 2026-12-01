import mongoose, { model, Schema } from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: String,
        password: String,
        email: String,
    }
)

export const User = model("User",userSchema);
import mongoose, { Schema } from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {type: String, required: true, trim: true},
        age: Number,
        email: {type: String, required: true, unique: true}
    },
    {timestamps: true}
)

export const user = mongoose.model("User",userSchema)
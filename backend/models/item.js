import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        category: {
            type: String,
            required: true
        },
        description: {
            type: String,
            required: true
        },
        location: {
            type: String,
            required: true
        },
        date: {
            type: Date,
            required: true
        },
        type: {
            type: String,
            enum: ["Lost", "Found"],
            required: true
        },
        image: {
            type: String,
            default: ""
        },
        status: {
            type: String,
            enum: ["Available", "Claimed", "Returned"],
            default: "Available"
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User"
        }
    },
    { timestamps: true }
);

const Item = mongoose.model("Item", itemSchema);

export default Item;
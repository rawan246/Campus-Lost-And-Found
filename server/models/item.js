
import mongoose from "mongoose"

const itemSchema = new mongoose.Schema(
    {
        email: { type: String, required: true },
        itemName: { type: String, required: true },
        description: { type: String, required: true },
        category: { type: String, required: true },

        type: {
            type: String,
            enum: ["Lost", "Found"],
            required: true
        },

        location: { type: String, required: true },
        lat: { type: Number },
        lng: { type: Number },
        date: { type: Date, required: true },
        image: { type: String, default: "" },
        isResolved: { type: Boolean, default: false }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: true
        },
        versionKey: false
    }
)

const itemModel = new mongoose.model("ItemsTbl", itemSchema, "ItemsTbl")

export default itemModel

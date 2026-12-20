
import mongoose from "mongoose"

const claimSchema = new mongoose.Schema(
    {
        itemId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "ItemsTbl",
            required: true
        },

        email: { type: String, required: true },

        claimMessage: { type: String, required: true },

        status: {
            type: String,
            enum: ["Pending", "Approved", "Rejected"],
            default: "Pending"
        },

        claimDate: { type: Date, default: Date.now },

        isReviewed: { type: Boolean, default: false }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: true
        },
        versionKey: false
    }
)

const claimModel = new mongoose.model("ClaimsTbl", claimSchema, "ClaimsTbl")

export default claimModel

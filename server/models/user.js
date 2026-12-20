
import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
    {
        username: { type: String, required: true },

        email: { type: String, required: true, unique: true },

        password: { type: String, required: true },

        accountType: {
            type: String,
            enum: ["Student", "Staff", "Admin"],
            required: true
        }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: true
        },
        versionKey: false
    }
)

const userModel = new mongoose.model("UsersTbl", userSchema, "UsersTbl")

export default userModel

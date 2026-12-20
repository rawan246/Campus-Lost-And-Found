
import mongoose from "mongoose"

const categorySchema = new mongoose.Schema(
    {
        categoryName: { type: String, required: true },

        description: { type: String, required: true },

        itemCount: { type: Number, default: 0 },

        isActive: { type: Boolean, default: true },

        createdDate: { type: Date, default: Date.now }
    },
    {
        timestamps: {
            createdAt: true,
            updatedAt: true
        },
        versionKey: false
    }
)

const categoryModel = new mongoose.model("CategoriesTbl", categorySchema, "CategoriesTbl")

export default categoryModel

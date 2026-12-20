
import "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import userModel from "./models/user.js";

const updateAdmin = async () => {
    try {
        const {
            UID,
            PWD,
            DB,
            ADMIN_USERNAME,
            ADMIN_EMAIL,
            ADMIN_PASSWORD
        } = process.env;

        if (
            !UID || !PWD || !DB ||
            !ADMIN_USERNAME || !ADMIN_EMAIL || !ADMIN_PASSWORD
        ) {
            throw new Error("Missing required environment variables.");
        }

        if (ADMIN_PASSWORD.length < 8) {
            throw new Error("Admin password must be at least 8 characters.");
        }

        const mongoURI =
            `mongodb+srv://${UID}:${encodeURIComponent(PWD)}@campuslostfound.ucx7hzk.mongodb.net/${DB}`;

        await mongoose.connect(mongoURI);

        const email = ADMIN_EMAIL.trim().toLowerCase();

        // Check whether the new email belongs to another account
        const emailOwner = await userModel.findOne({ email });

        if (emailOwner && emailOwner.accountType !== "Admin") {
            throw new Error("This email belongs to another user.");
        }

        // Find the existing Admin account
        let admin = await userModel.findOne({ accountType: "Admin" });

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);

        if (admin) {
            admin.username = ADMIN_USERNAME.trim();
            admin.email = email;
            admin.password = hashedPassword;

            await admin.save();

            console.log("Admin account updated successfully.");
        } else {
            await userModel.create({
                username: ADMIN_USERNAME.trim(),
                email,
                password: hashedPassword,
                accountType: "Admin"
            });

            console.log("Admin account created successfully.");
        }

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
};

updateAdmin();


import express from "express";
import cors from "cors";
import dotenv from "dotenv/config";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import userModel from "./models/user.js";
import itemModel from "./models/item.js";
import claimModel from "./models/claim.js";
import categoryModel from "./models/category.js";

const CampusLostFound = new express();

CampusLostFound.use(express.json({ limit: "2mb" }));
CampusLostFound.use(cors());

// Check JWT Secret
if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing in .env file!");
}

// ======================================
// AUTHENTICATION MIDDLEWARE
// ======================================

const authenticateToken = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    const token = authHeader && authHeader.split(" ")[1];

    if (!token) {
        return res.status(401).send("Access denied. Token required!");
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const currentUser = await userModel.findById(decoded.id)
            .select("-password");

        if (!currentUser) {
            return res.status(401).send("User account not found!");
        }

        req.user = {
            id: currentUser._id.toString(),
            email: currentUser.email,
            accountType: currentUser.accountType
        };

        next();

    } catch (err) {
        return res.status(403).send("Invalid or expired token!");
    }
};

// Role Authorization Middleware
const authorizeRoles = (...roles) => {
    return (req, res, next) => {
        if (!req.user || !roles.includes(req.user.accountType)) {
            return res.status(403).send("You do not have permission!");
        }

        next();
    };
};

// Check whether the logged-in user owns a record
const isOwner = (recordEmail, userEmail) => {
    return (
        typeof recordEmail === "string" &&
        typeof userEmail === "string" &&
        recordEmail.toLowerCase() === userEmail.toLowerCase()
    );
};

// ======================================
// TEST ROUTE
// ======================================

CampusLostFound.get("/", (req, res) => {
    res.send("Campus Lost & Found Server is Running!");
});

// ======================================
// USERS
// ======================================

// Add User - Public Registration (Student Only)
CampusLostFound.post("/addUser", async (req, res) => {
    try {
        const { username, email, password } = req.body || {};

        if (
            typeof username !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !username.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).send("Please fill all fields!");
        }

        if (password.length < 6) {
            return res.status(400).send("Password must be at least 6 characters!");
        }

        const userEmail = email.trim().toLowerCase();

        const myResult = await userModel.findOne({
            email: userEmail
        });

        if (myResult) {
            return res.status(409).send("User already exists!");
        }

        const encryptedPassword = await bcrypt.hash(password, 10);

        await userModel.create({
            username: username.trim(),
            email: userEmail,
            password: encryptedPassword,
            accountType: "Student"
        });

        res.status(201).send("New User Added!");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// User Login - Generate JWT
CampusLostFound.post("/userLogin", async (req, res) => {
    try {
        const { email, password } = req.body || {};

        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).send("Please enter email and password!");
        }

        const myResult = await userModel.findOne({
            email: email.trim().toLowerCase()
        });

        if (!myResult) {
            return res.status(404).send("Invalid User!");
        }

        const chkPassword = await bcrypt.compare(
            password,
            myResult.password
        );

        if (!chkPassword) {
            return res.status(401).send("Login Failed!");
        }

        const user = {
            id: myResult._id,
            username: myResult.username,
            email: myResult.email,
            accountType: myResult.accountType
        };

        const token = jwt.sign(
            {
                id: myResult._id.toString(),
                email: myResult.email,
                accountType: myResult.accountType
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "2h"
            }
        );

        return res.send({
            message: "Login Success!",
            user,
            token
        });

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// ======================================
// ADMIN USER MANAGEMENT
// ======================================

// Get All Users - Admin Only
CampusLostFound.get(
    "/allUsers",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            const users = await userModel.find()
                .select("-password")
                .sort({ createdAt: -1 });

            res.send(users);

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Update User Role - Admin Only
CampusLostFound.put(
    "/updateUserRole/:userId",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            const { userId } = req.params;
            const { accountType } = req.body || {};

            if (!mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).send("Invalid User ID!");
            }

            if (!["Student", "Staff"].includes(accountType)) {
                return res.status(400).send(
                    "Role must be Student or Staff!"
                );
            }

            const myUser = await userModel.findById(userId);

            if (!myUser) {
                return res.status(404).send("User not found!");
            }

            if (myUser.accountType === "Admin") {
                return res.status(403).send(
                    "Admin role cannot be changed!"
                );
            }

            const updatedUser = await userModel.findByIdAndUpdate(
                userId,
                { accountType },
                { new: true, runValidators: true }
            ).select("-password");

            res.send({
                message: "User role updated successfully!",
                user: updatedUser
            });

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Delete User - Admin Only
CampusLostFound.delete(
    "/deleteUser/:userId",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            const { userId } = req.params;

            if (!mongoose.Types.ObjectId.isValid(userId)) {
                return res.status(400).send("Invalid User ID!");
            }

            const myUser = await userModel.findById(userId);

            if (!myUser) {
                return res.status(404).send("User not found!");
            }

            if (myUser.accountType === "Admin") {
                return res.status(403).send(
                    "Admin accounts cannot be deleted!"
                );
            }

            if (myUser._id.toString() === req.user.id) {
                return res.status(403).send(
                    "You cannot delete your own account!"
                );
            }

            const userItems = await itemModel.find({
                email: myUser.email
            }).select("_id");

            const itemIds = userItems.map(item => item._id);

            await claimModel.deleteMany({
                $or: [
                    { email: myUser.email },
                    { itemId: { $in: itemIds } }
                ]
            });

            await itemModel.deleteMany({
                email: myUser.email
            });

            await userModel.findByIdAndDelete(userId);

            res.send(
                "User and related items and claims deleted successfully!"
            );

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// ======================================
// ITEMS
// ======================================

// Add New Item - Any Logged-in User
CampusLostFound.post("/addItem", authenticateToken, async (req, res) => {
    try {
        const {
            itemName,
            description,
            category,
            type,
            location,
            lat,
            lng,
            date,
            image
        } = req.body || {};

        if (
            typeof itemName !== "string" ||
            typeof description !== "string" ||
            typeof category !== "string" ||
            typeof type !== "string" ||
            typeof location !== "string" ||
            !itemName.trim() ||
            !description.trim() ||
            !category.trim() ||
            !location.trim() ||
            !date
        ) {
            return res.status(400).send("Please fill all required fields!");
        }

        if (!["Lost", "Found"].includes(type)) {
            return res.status(400).send("Invalid item type!");
        }

        if (isNaN(new Date(date).getTime())) {
            return res.status(400).send("Invalid date!");
        }

        if ((lat === undefined) !== (lng === undefined)) {
            return res.status(400).send("Both coordinates are required!");
        }

        if (lat !== undefined) {
            if (
                !Number.isFinite(Number(lat)) ||
                !Number.isFinite(Number(lng)) ||
                Number(lat) < -90 ||
                Number(lat) > 90 ||
                Number(lng) < -180 ||
                Number(lng) > 180
            ) {
                return res.status(400).send("Invalid location coordinates!");
            }
        }

        const newItem = {
            email: req.user.email,
            itemName: itemName.trim(),
            description: description.trim(),
            category: category.trim(),
            type,
            location: location.trim(),
            lat,
            lng,
            date,
            image
        };

        await itemModel.create(newItem);

        res.status(201).send("New Item Added!");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Get All Items - Public
CampusLostFound.get("/allItems", async (req, res) => {
    try {
        const myResult = await itemModel.find()
            .sort({ createdAt: -1 });

        res.send(myResult);

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Get One Item - Public
CampusLostFound.get("/item/:itemId", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.itemId)) {
            return res.status(400).send("Invalid Item ID!");
        }

        const myResult = await itemModel.findById(req.params.itemId);

        if (myResult) {
            res.send(myResult);
        } else {
            res.status(404).send("Item not found!");
        }

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Update Item - Owner, Staff or Admin
CampusLostFound.put(
    "/updateItem/:itemId",
    authenticateToken,
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.itemId)) {
                return res.status(400).send("Invalid Item ID!");
            }

            const myItem = await itemModel.findById(req.params.itemId);

            if (!myItem) {
                return res.status(404).send("Item not found!");
            }

            const isStaffOrAdmin = ["Staff", "Admin"].includes(
                req.user.accountType
            );

            if (!isOwner(myItem.email, req.user.email) && !isStaffOrAdmin) {
                return res.status(403).send(
                    "You cannot update another user's item!"
                );
            }

            const {
                itemName,
                description,
                category,
                type,
                location,
                lat,
                lng,
                date,
                image,
                isResolved
            } = req.body || {};

            const updateData = {};

            if (itemName !== undefined) {
                if (typeof itemName !== "string" || !itemName.trim()) {
                    return res.status(400).send("Invalid item name!");
                }
                updateData.itemName = itemName.trim();
            }

            if (description !== undefined) {
                if (typeof description !== "string" || !description.trim()) {
                    return res.status(400).send("Invalid description!");
                }
                updateData.description = description.trim();
            }

            if (category !== undefined) {
                if (typeof category !== "string" || !category.trim()) {
                    return res.status(400).send("Invalid category!");
                }
                updateData.category = category.trim();
            }

            if (location !== undefined) {
                if (typeof location !== "string" || !location.trim()) {
                    return res.status(400).send("Invalid location!");
                }
                updateData.location = location.trim();
            }

            if (image !== undefined) {
                updateData.image = image;
            }

            // Only Staff and Admin can change resolved status
            if (isResolved !== undefined) {
                if (!isStaffOrAdmin) {
                    return res.status(403).send(
                        "Only Staff or Admin can change item resolved status!"
                    );
                }

                if (typeof isResolved !== "boolean") {
                    return res.status(400).send("Invalid resolved status!");
                }

                updateData.isResolved = isResolved;
            }

            if (type !== undefined) {
                if (!["Lost", "Found"].includes(type)) {
                    return res.status(400).send("Invalid item type!");
                }
                updateData.type = type;
            }

            if (date !== undefined) {
                if (isNaN(new Date(date).getTime())) {
                    return res.status(400).send("Invalid date!");
                }
                updateData.date = date;
            }

            if (
                Object.keys(updateData).length === 0 &&
                lat === undefined &&
                lng === undefined
            ) {
                return res.status(400).send(
                    "No data provided for update!"
                );
            }

            if ((lat === undefined) !== (lng === undefined)) {
                return res.status(400).send(
                    "Both coordinates are required!"
                );
            }

            if (lat !== undefined) {
                if (
                    !Number.isFinite(Number(lat)) ||
                    !Number.isFinite(Number(lng)) ||
                    Number(lat) < -90 ||
                    Number(lat) > 90 ||
                    Number(lng) < -180 ||
                    Number(lng) > 180
                ) {
                    return res.status(400).send(
                        "Invalid location coordinates!"
                    );
                }

                updateData.lat = Number(lat);
                updateData.lng = Number(lng);
            }

            await itemModel.findByIdAndUpdate(
                req.params.itemId,
                updateData,
                { new: true, runValidators: true }
            );

            res.send("Item updated!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Delete Item - Student Owner or Admin (with restrictions)
CampusLostFound.delete(
    "/deleteItem/:itemId",
    authenticateToken,
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.itemId)) {
                return res.status(400).send("Invalid Item ID!");
            }

            const myItem = await itemModel.findById(req.params.itemId);

            if (!myItem) {
                return res.status(404).send("Item not found!");
            }

            const isAdmin = req.user.accountType === "Admin";

            const isStudentOwner =
                req.user.accountType === "Student" &&
                isOwner(myItem.email, req.user.email);

            // Staff cannot delete items
            if (!isAdmin && !isStudentOwner) {
                return res.status(403).send(
                    "You do not have permission to delete this item!"
                );
            }

            // Admin can only delete resolved items
            if (isAdmin && !myItem.isResolved) {
                return res.status(403).send(
                    "Admin can only delete resolved items!"
                );
            }

            // Students can only delete their own unresolved items
            if (isStudentOwner) {
                if (myItem.isResolved) {
                    return res.status(403).send(
                        "You cannot delete a resolved item!"
                    );
                }

                // Do not delete items with pending or approved claims
                const existingClaim = await claimModel.findOne({
                    itemId: myItem._id,
                    status: { $in: ["Pending", "Approved"] }
                });

                if (existingClaim) {
                    return res.status(409).send(
                        "Cannot delete item because it has active claims!"
                    );
                }
            }

            // Delete claims related to this item
            await claimModel.deleteMany({
                itemId: myItem._id
            });

            // Delete the item
            await itemModel.findByIdAndDelete(myItem._id);

            res.send("Item and related claims deleted successfully!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// ======================================
// CLAIMS
// ======================================

// Add New Claim - Logged-in User
CampusLostFound.post("/addClaim", authenticateToken, async (req, res) => {
    try {
        const { itemId, claimMessage } = req.body || {};

        if (
            !itemId ||
            typeof claimMessage !== "string" ||
            !claimMessage.trim()
        ) {
            return res.status(400).send("Please fill all required fields!");
        }

        if (!mongoose.Types.ObjectId.isValid(itemId)) {
            return res.status(400).send("Invalid Item ID!");
        }

        const userEmail = req.user.email;

        const myUser = await userModel.findOne({
            email: userEmail
        });

        if (!myUser) {
            return res.status(404).send("User not found!");
        }

        const myItem = await itemModel.findById(itemId);

        if (!myItem) {
            return res.status(404).send("Item not found!");
        }

        if (myItem.type !== "Found") {
            return res.status(400).send(
                "Only found items can be claimed!"
            );
        }

        if (myItem.isResolved) {
            return res.status(409).send("Item already claimed!");
        }

        if (isOwner(myItem.email, userEmail)) {
            return res.status(400).send(
                "You cannot claim your own item!"
            );
        }

        const existingClaim = await claimModel.findOne({
            itemId: itemId,
            email: userEmail,
            status: { $in: ["Pending", "Approved"] }
        });

        if (existingClaim) {
            return res.status(409).send("Claim already exists!");
        }

        await claimModel.create({
            itemId: itemId,
            email: userEmail,
            claimMessage: claimMessage.trim()
        });

        res.status(201).send("New Claim Added!");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Get All Claims - Staff and Admin
CampusLostFound.get(
    "/allClaims",
    authenticateToken,
    authorizeRoles("Staff", "Admin"),
    async (req, res) => {
        try {
            const myResult = await claimModel.find()
                .populate("itemId", "itemName location type image")
                .sort({ createdAt: -1 });

            res.send(myResult);

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Get Logged-in User Claims - Own Claims Only
CampusLostFound.get(
    "/myClaims/:email",
    authenticateToken,
    async (req, res) => {
        try {
            const myResult = await claimModel.find({
                email: req.user.email
            })
                .populate("itemId", "itemName location type image date")
                .sort({ createdAt: -1 });

            res.send(myResult);

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Get One Claim - Owner, Staff or Admin
CampusLostFound.get(
    "/claim/:claimId",
    authenticateToken,
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.claimId)) {
                return res.status(400).send("Invalid Claim ID!");
            }

            const myResult = await claimModel.findById(req.params.claimId)
                .populate("itemId", "itemName location type image");

            if (!myResult) {
                return res.status(404).send("Claim not found!");
            }

            const isStaffOrAdmin = ["Staff", "Admin"].includes(
                req.user.accountType
            );

            if (!isOwner(myResult.email, req.user.email) && !isStaffOrAdmin) {
                return res.status(403).send(
                    "You cannot view another user's claim!"
                );
            }

            res.send(myResult);

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Update Claim Status - Staff and Admin
CampusLostFound.put(
    "/reviewClaim/:claimId",
    authenticateToken,
    authorizeRoles("Staff", "Admin"),
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.claimId)) {
                return res.status(400).send("Invalid Claim ID!");
            }

            const { status } = req.body || {};

            if (!["Approved", "Rejected"].includes(status)) {
                return res.status(400).send("Invalid claim status!");
            }

            const myClaim = await claimModel.findById(req.params.claimId);

            if (!myClaim) {
                return res.status(404).send("Claim not found!");
            }

            if (myClaim.status !== "Pending") {
                return res.status(400).send("Claim already reviewed!");
            }

            const myItem = await itemModel.findById(myClaim.itemId);

            if (!myItem) {
                return res.status(404).send("Item not found!");
            }

            if (status === "Approved" && myItem.isResolved) {
                return res.status(409).send("Item already claimed!");
            }

            await claimModel.findByIdAndUpdate(
                req.params.claimId,
                {
                    status: status,
                    isReviewed: true
                },
                {
                    new: true,
                    runValidators: true
                }
            );

            if (status === "Approved") {
                await itemModel.findByIdAndUpdate(
                    myItem._id,
                    { isResolved: true }
                );

                await claimModel.updateMany(
                    {
                        itemId: myItem._id,
                        _id: { $ne: myClaim._id },
                        status: "Pending"
                    },
                    {
                        status: "Rejected",
                        isReviewed: true
                    }
                );

                return res.send("Claim Approved!");
            }

            res.send("Claim Rejected!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Delete Claim - Owner, Staff or Admin (Pending Claims Only)
CampusLostFound.delete(
    "/deleteClaim/:claimId",
    authenticateToken,
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.claimId)) {
                return res.status(400).send("Invalid Claim ID!");
            }

            const myClaim = await claimModel.findById(req.params.claimId);

            if (!myClaim) {
                return res.status(404).send("Claim not found!");
            }

            const isStaffOrAdmin = ["Staff", "Admin"].includes(
                req.user.accountType
            );

            if (!isOwner(myClaim.email, req.user.email) && !isStaffOrAdmin) {
                return res.status(403).send(
                    "You cannot delete another user's claim!"
                );
            }

            if (myClaim.status !== "Pending") {
                return res.status(400).send(
                    "Reviewed claims cannot be deleted!"
                );
            }

            await claimModel.findByIdAndDelete(req.params.claimId);

            res.send("Claim deleted!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// ======================================
// CATEGORIES
// ======================================

// Add New Category - Admin Only
CampusLostFound.post(
    "/addCategory",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            const { categoryName, description } = req.body || {};

            if (
                typeof categoryName !== "string" ||
                typeof description !== "string" ||
                !categoryName.trim() ||
                !description.trim()
            ) {
                return res.status(400).send("Please fill all fields!");
            }

            const allCategories = await categoryModel.find();

            const existingCategory = allCategories.find(
                category =>
                    category.categoryName.toLowerCase() ===
                    categoryName.trim().toLowerCase()
            );

            if (existingCategory) {
                return res.status(409).send("Category already exists!");
            }

            const itemCount = await itemModel.countDocuments({
                category: categoryName.trim()
            });

            await categoryModel.create({
                categoryName: categoryName.trim(),
                description: description.trim(),
                itemCount: itemCount
            });

            res.status(201).send("New Category Added!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Get All Categories - Public
CampusLostFound.get("/allCategories", async (req, res) => {
    try {
        const myResult = await categoryModel.find();

        const categories = await Promise.all(
            myResult.map(async (category) => {
                const itemCount = await itemModel.countDocuments({
                    category: category.categoryName
                });

                return {
                    ...category.toObject(),
                    itemCount: itemCount
                };
            })
        );

        res.send(categories);

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Get One Category - Public
CampusLostFound.get("/category/:categoryId", async (req, res) => {
    try {
        if (!mongoose.Types.ObjectId.isValid(req.params.categoryId)) {
            return res.status(400).send("Invalid Category ID!");
        }

        const myResult = await categoryModel.findById(
            req.params.categoryId
        );

        if (myResult) {
            const itemCount = await itemModel.countDocuments({
                category: myResult.categoryName
            });

            return res.send({
                ...myResult.toObject(),
                itemCount: itemCount
            });
        }

        res.status(404).send("Category not found!");

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error!");
    }
});

// Update Category - Admin Only
CampusLostFound.put(
    "/updateCategory/:categoryId",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.categoryId)) {
                return res.status(400).send("Invalid Category ID!");
            }

            const {
                categoryName,
                description,
                isActive
            } = req.body || {};

            const oldCategory = await categoryModel.findById(
                req.params.categoryId
            );

            if (!oldCategory) {
                return res.status(404).send("Category not found!");
            }

            const updateData = {};

            if (categoryName !== undefined) {
                if (
                    typeof categoryName !== "string" ||
                    !categoryName.trim()
                ) {
                    return res.status(400).send("Invalid category name!");
                }

                const allCategories = await categoryModel.find();

                const duplicateCategory = allCategories.find(
                    category =>
                        category._id.toString() !== req.params.categoryId &&
                        category.categoryName.toLowerCase() ===
                        categoryName.trim().toLowerCase()
                );

                if (duplicateCategory) {
                    return res.status(409).send(
                        "Category already exists!"
                    );
                }

                updateData.categoryName = categoryName.trim();
            }

            if (description !== undefined) {
                if (
                    typeof description !== "string" ||
                    !description.trim()
                ) {
                    return res.status(400).send("Invalid description!");
                }

                updateData.description = description.trim();
            }

            if (isActive !== undefined) {
                if (typeof isActive !== "boolean") {
                    return res.status(400).send(
                        "Invalid category status!"
                    );
                }

                updateData.isActive = isActive;
            }

            if (Object.keys(updateData).length === 0) {
                return res.status(400).send(
                    "No data provided for update!"
                );
            }

            await categoryModel.findByIdAndUpdate(
                req.params.categoryId,
                updateData,
                { new: true, runValidators: true }
            );

            // Update item categories if category name changed
            if (
                categoryName !== undefined &&
                oldCategory.categoryName !== categoryName.trim()
            ) {
                await itemModel.updateMany(
                    { category: oldCategory.categoryName },
                    { category: categoryName.trim() }
                );
            }

            res.send("Category updated!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// Delete Category - Admin Only
CampusLostFound.delete(
    "/deleteCategory/:categoryId",
    authenticateToken,
    authorizeRoles("Admin"),
    async (req, res) => {
        try {
            if (!mongoose.Types.ObjectId.isValid(req.params.categoryId)) {
                return res.status(400).send("Invalid Category ID!");
            }

            const myResult = await categoryModel.findById(
                req.params.categoryId
            );

            if (!myResult) {
                return res.status(404).send("Category not found!");
            }

            const itemCount = await itemModel.countDocuments({
                category: myResult.categoryName
            });

            if (itemCount > 0) {
                return res.status(400).send(
                    "Cannot delete category because it contains items!"
                );
            }

            await categoryModel.findByIdAndDelete(req.params.categoryId);

            res.send("Category deleted!");

        } catch (err) {
            console.log(err);
            res.status(500).send("Server Error!");
        }
    }
);

// ======================================
// CONNECT TO DATABASE AND RUN SERVER
// ======================================

const PORT = process.env.PORT || 5000;

const mongoUser = encodeURIComponent(process.env.MONGO_USER || "");
const mongoPassword = encodeURIComponent(process.env.MONGO_PASSWORD || "");
const databaseName = process.env.DB || "CampusLostFound";

if (!mongoUser || !mongoPassword) {
    throw new Error("MongoDB username or password is missing in .env!");
}

const mongoURI =
    `mongodb+srv://${mongoUser}:${mongoPassword}@campuslostfound.ucx7hzk.mongodb.net/${databaseName}`;

const startServer = async () => {
    try {
        await mongoose.connect(mongoURI);

        console.log("Database connected!");

        CampusLostFound.listen(PORT, () => {
            console.log(`Server running at port ${PORT}`);
        });

    } catch (err) {
        console.log("Database connection failed:", err.message);
        process.exit(1);
    }
};

startServer();

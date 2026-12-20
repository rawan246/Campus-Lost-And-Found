
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000";

// Get Saved User
const getSavedUser = () => {
    try {
        return JSON.parse(localStorage.getItem("user")) || null;
    } catch (err) {
        return null;
    }
};

// Get Saved Token
const getSavedToken = () => {
    return localStorage.getItem("token") || null;
};

// Get Authentication Config
const getAuthConfig = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Sign Up
export const addUserThunk = createAsyncThunk(
    "user/addUserThunk",
    async (newUser) => {
        const myResult = await axios.post(
            `${API_URL}/addUser`,
            newUser
        );

        return myResult.data;
    }
);

// Login
export const loginThunk = createAsyncThunk(
    "user/loginThunk",
    async (userData) => {
        const myResult = await axios.post(
            `${API_URL}/userLogin`,
            userData
        );

        localStorage.setItem(
            "user",
            JSON.stringify(myResult.data.user)
        );

        if (myResult.data.token) {
            localStorage.setItem("token", myResult.data.token);
        } else {
            localStorage.removeItem("token");
        }

        return myResult.data;
    }
);

// Get All Users - Admin Only
export const readUsersThunk = createAsyncThunk(
    "user/readUsersThunk",
    async () => {
        const myResult = await axios.get(
            `${API_URL}/allUsers`,
            getAuthConfig()
        );

        return myResult.data;
    }
);

// Update User Role - Admin Only
export const updateUserRoleThunk = createAsyncThunk(
    "user/updateUserRoleThunk",
    async ({ userId, accountType }) => {
        const myResult = await axios.put(
            `${API_URL}/updateUserRole/${userId}`,
            { accountType },
            getAuthConfig()
        );

        return myResult.data;
    }
);

// Delete User - Admin Only
export const deleteUserThunk = createAsyncThunk(
    "user/deleteUserThunk",
    async (userId) => {
        const myResult = await axios.delete(
            `${API_URL}/deleteUser/${userId}`,
            getAuthConfig()
        );

        return {
            userId,
            message: myResult.data
        };
    }
);

const initialState = {
    user: getSavedUser(),
    token: getSavedToken(),
    users: [],
    isLoading: false,
    msg: null,
    error: null
};

const userSlice = createSlice({
    name: "userSlice",
    initialState,

    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            state.msg = null;
            state.error = null;
            state.users = [];
        },

        clearMessage: (state) => {
            state.msg = null;
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        // Sign Up
        builder.addCase(addUserThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(addUserThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(addUserThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Login
        builder.addCase(loginThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(loginThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.user = action.payload.user;
            state.token = action.payload.token || null;
            state.msg = action.payload.message;
        });

        builder.addCase(loginThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Get All Users
        builder.addCase(readUsersThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(readUsersThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.users = action.payload;
        });

        builder.addCase(readUsersThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Update User Role
        builder.addCase(updateUserRoleThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(updateUserRoleThunk.fulfilled, (state, action) => {
            state.isLoading = false;

            const updatedUser = action.payload.user;

            state.users = state.users.map((user) =>
                user._id === updatedUser._id ? updatedUser : user
            );

            state.msg = action.payload.message;
        });

        builder.addCase(updateUserRoleThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Delete User
        builder.addCase(deleteUserThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(deleteUserThunk.fulfilled, (state, action) => {
            state.isLoading = false;

            state.users = state.users.filter(
                (user) => user._id !== action.payload.userId
            );

            state.msg = action.payload.message;
        });

        builder.addCase(deleteUserThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });
    }
});

export const { logout, clearMessage } = userSlice.actions;

// Logout User
export const logoutUser = () => (dispatch) => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    dispatch(logout());
};

export default userSlice.reducer;

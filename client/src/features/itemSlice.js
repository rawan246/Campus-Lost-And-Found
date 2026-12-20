
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const API_URL = "http://localhost:5000";

// Get Token
const getAuthConfig = () => {
    const token = localStorage.getItem("token");

    return {
        headers: {
            Authorization: `Bearer ${token}`
        }
    };
};

// Read All Items
export const readItemThunk = createAsyncThunk(
    "item/readItemThunk",
    async () => {
        const myResult = await axios.get(
            `${API_URL}/allItems`
        );
        return myResult.data;
    }
);

// Read One Item
export const readOneItemThunk = createAsyncThunk(
    "item/readOneItemThunk",
    async (itemId) => {
        const myResult = await axios.get(
            `${API_URL}/item/${itemId}`
        );
        return myResult.data;
    }
);

// Add New Item
export const addItemThunk = createAsyncThunk(
    "item/addItemThunk",
    async (newItem) => {
        const myResult = await axios.post(
            `${API_URL}/addItem`,
            newItem,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Update Item
export const updateItemThunk = createAsyncThunk(
    "item/updateItemThunk",
    async ({ itemId, updateData }) => {
        const myResult = await axios.put(
            `${API_URL}/updateItem/${itemId}`,
            updateData,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Delete Item
export const deleteItemThunk = createAsyncThunk(
    "item/deleteItemThunk",
    async (itemId) => {
        const myResult = await axios.delete(
            `${API_URL}/deleteItem/${itemId}`,
            getAuthConfig()
        );
        return myResult.data;
    }
);

const initialState = {
    items: [],
    selectedItem: null,
    isLoading: false,
    msg: null,
    error: null
};

const itemSlice = createSlice({
    name: "itemSlice",
    initialState,

    reducers: {
        clearMessage: (state) => {
            state.msg = null;
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        // Read Items
        builder.addCase(readItemThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(readItemThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.items = action.payload;
        });

        builder.addCase(readItemThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Read One Item
        builder.addCase(readOneItemThunk.pending, (state) => {
            state.isLoading = true;
            state.selectedItem = null;
            state.error = null;
        });

        builder.addCase(readOneItemThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.selectedItem = action.payload;
        });

        builder.addCase(readOneItemThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Add Item
        builder.addCase(addItemThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(addItemThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(addItemThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Update Item
        builder.addCase(updateItemThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(updateItemThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(updateItemThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Delete Item
        builder.addCase(deleteItemThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(deleteItemThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(deleteItemThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });
    }
});

export const { clearMessage } = itemSlice.actions;

export default itemSlice.reducer;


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

// Add Category
export const addCategoryThunk = createAsyncThunk(
    "category/addCategoryThunk",
    async (newCategory) => {
        const myResult = await axios.post(
            `${API_URL}/addCategory`,
            newCategory,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Read All Categories
export const readCategoriesThunk = createAsyncThunk(
    "category/readCategoriesThunk",
    async () => {
        const myResult = await axios.get(
            `${API_URL}/allCategories`
        );
        return myResult.data;
    }
);

// Update Category
export const updateCategoryThunk = createAsyncThunk(
    "category/updateCategoryThunk",
    async ({ categoryId, updateData }) => {
        const myResult = await axios.put(
            `${API_URL}/updateCategory/${categoryId}`,
            updateData,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Delete Category
export const deleteCategoryThunk = createAsyncThunk(
    "category/deleteCategoryThunk",
    async (categoryId) => {
        const myResult = await axios.delete(
            `${API_URL}/deleteCategory/${categoryId}`,
            getAuthConfig()
        );
        return myResult.data;
    }
);

const initialState = {
    categories: [],
    isLoading: false,
    msg: null,
    error: null
};

const categorySlice = createSlice({
    name: "categorySlice",
    initialState,

    reducers: {
        clearMessage: (state) => {
            state.msg = null;
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        // Add Category
        builder.addCase(addCategoryThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(addCategoryThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(addCategoryThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Read Categories
        builder.addCase(readCategoriesThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(readCategoriesThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.categories = action.payload;
        });

        builder.addCase(readCategoriesThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Update Category
        builder.addCase(updateCategoryThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(updateCategoryThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(updateCategoryThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Delete Category
        builder.addCase(deleteCategoryThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(deleteCategoryThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(deleteCategoryThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });
    }
});

export const { clearMessage } = categorySlice.actions;

export default categorySlice.reducer;

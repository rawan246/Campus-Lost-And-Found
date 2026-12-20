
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

// Add New Claim
export const addClaimThunk = createAsyncThunk(
    "claim/addClaimThunk",
    async (newClaim) => {
        const myResult = await axios.post(
            `${API_URL}/addClaim`,
            newClaim,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Read All Claims
export const readClaimsThunk = createAsyncThunk(
    "claim/readClaimsThunk",
    async () => {
        const myResult = await axios.get(
            `${API_URL}/allClaims`,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Read User Claims
export const readMyClaimsThunk = createAsyncThunk(
    "claim/readMyClaimsThunk",
    async (email) => {
        const myResult = await axios.get(
            `${API_URL}/myClaims/${encodeURIComponent(email)}`,
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Update Claim Status
export const reviewClaimThunk = createAsyncThunk(
    "claim/reviewClaimThunk",
    async ({ claimId, status }) => {
        const myResult = await axios.put(
            `${API_URL}/reviewClaim/${claimId}`,
            { status },
            getAuthConfig()
        );
        return myResult.data;
    }
);

// Delete Claim
export const deleteClaimThunk = createAsyncThunk(
    "claim/deleteClaimThunk",
    async (claimId) => {
        const myResult = await axios.delete(
            `${API_URL}/deleteClaim/${claimId}`,
            getAuthConfig()
        );
        return myResult.data;
    }
);

const initialState = {
    claims: [],
    isLoading: false,
    msg: null,
    error: null
};

const claimSlice = createSlice({
    name: "claimSlice",
    initialState,

    reducers: {
        clearMessage: (state) => {
            state.msg = null;
            state.error = null;
        }
    },

    extraReducers: (builder) => {

        // Add Claim
        builder.addCase(addClaimThunk.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });

        builder.addCase(addClaimThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(addClaimThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Read All Claims
        builder.addCase(readClaimsThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(readClaimsThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.claims = action.payload;
        });

        builder.addCase(readClaimsThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Read User Claims
        builder.addCase(readMyClaimsThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(readMyClaimsThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.claims = action.payload;
        });

        builder.addCase(readMyClaimsThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Review Claim
        builder.addCase(reviewClaimThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(reviewClaimThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(reviewClaimThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });

        // Delete Claim
        builder.addCase(deleteClaimThunk.pending, (state) => {
            state.isLoading = true;
        });

        builder.addCase(deleteClaimThunk.fulfilled, (state, action) => {
            state.isLoading = false;
            state.msg = action.payload;
        });

        builder.addCase(deleteClaimThunk.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.error.message;
        });
    }
});

export const { clearMessage } = claimSlice.actions;

export default claimSlice.reducer;

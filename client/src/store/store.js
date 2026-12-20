
import { configureStore } from "@reduxjs/toolkit";

import itemReducer from "../features/itemSlice";
import userReducer from "../features/userSlice";
import claimReducer from "../features/claimSlice";
import categoryReducer from "../features/categorySlice";

const store = configureStore({
    reducer: {
        item: itemReducer,
        user: userReducer,
        claim: claimReducer,
        category: categoryReducer
    }
});

export default store;

import {
    addPurchase,
    deleteParchase,
    getAllPurchase,
    getProductBySuppliers,
    getSinglePurchase,
    updatePurchase,
} from "../hook/purchaseHook";

const { createSlice } = require("@reduxjs/toolkit");

const purchaseSlice = createSlice({
    name: "purchase",
    initialState: {
        products: null,
        purchases: null,
        isLoading: false,
        error: null,
        purchase: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getSinglePurchase.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSinglePurchase.fulfilled, (state, action) => {
                state.purchase = action.payload;
                state.isLoading = false;
            })
            .addCase(getSinglePurchase.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error?.message || "Failed to load";
            })

            .addCase(getAllPurchase.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllPurchase.fulfilled, (state, action) => {
                state.purchases = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllPurchase.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error?.message || "Failed to load";
            })
            .addCase(addPurchase.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addPurchase.fulfilled, (state, action) => {
                state.purchases = action.payload;
                state.isLoading = false;
            })
            .addCase(addPurchase.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error?.message || "Failed to load";
            })
             .addCase(updatePurchase.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updatePurchase.fulfilled, (state, action) => {
                state.purchase = action.payload;
                state.isLoading = false;
            })
            .addCase(updatePurchase.rejected, (state, action) => {
                state.error =
                    action.payload ||
                    action.error?.message ||
                    "something wents worng";
                state.isLoading = false;
            })
            .addCase(deleteParchase.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteParchase.fulfilled, (state, action) => {
                state.purchases = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteParchase.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error?.message || "Failed to load";
            })
            .addCase(getProductBySuppliers.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getProductBySuppliers.fulfilled, (state, action) => {
                state.products = action.payload;
                state.isLoading = false;
            })
            .addCase(getProductBySuppliers.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error?.message || "Failed to load";
            });
    },
});

export default purchaseSlice.reducer;

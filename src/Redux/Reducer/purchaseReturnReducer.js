import { createSlice } from "@reduxjs/toolkit";
import {
    addPurchaseReturn,
    deletePurchaseReturn,
    getAllPurchaseReturns,
    getPurchaseItemsForReturn,
    getSinglePurchaseReturn,
    updatePurchaseReturn,
} from "../hook/purchaseReturnHook";

const purchaseReturnSlice = createSlice({
    name: "purchaseReturn",
    initialState: {
        returns: null,
        purchaseItems: null,
        currentReturn: null,
        createdReturn: null,
        isLoading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getPurchaseItemsForReturn.pending, (state) => {
                state.purchaseItems = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getPurchaseItemsForReturn.fulfilled, (state, action) => {
                state.purchaseItems = action.payload;
                state.isLoading = false;
            })
            .addCase(getPurchaseItemsForReturn.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to load";
                state.isLoading = false;
            })
            .addCase(getSinglePurchaseReturn.pending, (state) => {
                state.currentReturn = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSinglePurchaseReturn.fulfilled, (state, action) => {
                state.currentReturn = action.payload;
                state.isLoading = false;
            })
            .addCase(getSinglePurchaseReturn.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to load";
                state.isLoading = false;
            })
            .addCase(addPurchaseReturn.pending, (state) => {
                state.createdReturn = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addPurchaseReturn.fulfilled, (state, action) => {
                state.createdReturn = action.payload;
                state.isLoading = false;
            })
            .addCase(addPurchaseReturn.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to save";
                state.isLoading = false;
            })
            .addCase(updatePurchaseReturn.pending, (state) => {
                state.createdReturn = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updatePurchaseReturn.fulfilled, (state, action) => {
                state.createdReturn = action.payload;
                state.currentReturn = action.payload;
                state.isLoading = false;
            })
            .addCase(updatePurchaseReturn.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to update";
                state.isLoading = false;
            })
            .addCase(getAllPurchaseReturns.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllPurchaseReturns.fulfilled, (state, action) => {
                state.returns = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllPurchaseReturns.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to load";
                state.isLoading = false;
            })
            .addCase(deletePurchaseReturn.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deletePurchaseReturn.fulfilled, (state, action) => {
                state.createdReturn = action.payload;
                state.isLoading = false;
            })
            .addCase(deletePurchaseReturn.rejected, (state, action) => {
                state.error =
                    action.payload || action.error?.message || "Failed to delete";
                state.isLoading = false;
            });
    },
});

export default purchaseReturnSlice.reducer;

import { createSlice } from "@reduxjs/toolkit";
import {
    addSuppliers,
    addSupplierVariant,
    deleteSuppliers,
    deleteVariantSupplier,
    getAllSupplierById,
    getAllSupplierWithTrush,
    getAllSuppliers,
    getInventoryDetails,
    getSingleSupplier,
    restoreSuppliers,
    updateIsDefult,
    updateIsPreferred,
    updateSupplier,
} from "../hook/suppliersHook";

const suppliersSlice = createSlice({
    name: "blog",
    initialState: {
        inventory: null,
        delete: null,
        status: null,
        suppliers: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearBrandsState: (state) => {
            state.suppliers = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addSuppliers.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addSuppliers.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(addSuppliers.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllSuppliers.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllSuppliers.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllSuppliers.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllSupplierWithTrush.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllSupplierWithTrush.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllSupplierWithTrush.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(deleteSuppliers.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteSuppliers.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteSuppliers.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(restoreSuppliers.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(restoreSuppliers.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(restoreSuppliers.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getSingleSupplier.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSingleSupplier.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(getSingleSupplier.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(updateSupplier.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateSupplier.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(updateSupplier.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllSupplierById.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllSupplierById.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllSupplierById.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(addSupplierVariant.pending, (state) => {
                state.suppliers = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addSupplierVariant.fulfilled, (state, action) => {
                state.suppliers = action.payload;
                state.isLoading = false;
            })
            .addCase(addSupplierVariant.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(updateIsDefult.pending, (state) => {
                state.status = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateIsDefult.fulfilled, (state, action) => {
                state.status = action.payload;
                state.isLoading = false;
            })
            .addCase(updateIsDefult.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(updateIsPreferred.pending, (state) => {
                state.status = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateIsPreferred.fulfilled, (state, action) => {
                state.status = action.payload;
                state.isLoading = false;
            })
            .addCase(updateIsPreferred.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(deleteVariantSupplier.pending, (state) => {
                state.status = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteVariantSupplier.fulfilled, (state, action) => {
                state.status = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteVariantSupplier.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getInventoryDetails.pending, (state) => {
                state.inventory = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getInventoryDetails.fulfilled, (state, action) => {
                state.inventory = action.payload;
                state.isLoading = false;
            })
            .addCase(getInventoryDetails.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            });
    },
});

export const { clearBrandsState } = suppliersSlice.actions;
export default suppliersSlice.reducer;

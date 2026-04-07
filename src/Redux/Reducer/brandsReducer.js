import { createSlice } from "@reduxjs/toolkit";
import {
    addBrand,
    deleteBrand,
    getAllBrand,
    getAllBrandWithTrush,
    getSingleBrand,
    updateBrand,
    withdrowDeleteBrands,
} from "../hook/brandsHook";

const brandsSlice = createSlice({
    name: "blog",
    initialState: {
        delete: null,
        brands: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearBrandsState: (state) => {
            state.brands = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addBrand.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addBrand.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(addBrand.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllBrandWithTrush.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllBrandWithTrush.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(getAllBrandWithTrush.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(deleteBrand.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteBrand.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(deleteBrand.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(withdrowDeleteBrands.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(withdrowDeleteBrands.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(withdrowDeleteBrands.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getSingleBrand.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSingleBrand.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(getSingleBrand.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(updateBrand.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateBrand.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(updateBrand.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllBrand.pending, (state) => {
                state.brands = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllBrand.fulfilled, (state, action) => {
                state.brands = action.payload;

                state.isLoading = false;
            })
            .addCase(getAllBrand.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            });
    },
});

export const { clearBrandsState } = brandsSlice.actions;
export default brandsSlice.reducer;

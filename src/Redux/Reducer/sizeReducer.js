import {
    addSize,
    deleteSize,
    getAllSize,
    getSingleSize,
    restoreSize,
    updateSize,
    getAllSizeFrontend,
} from "@/modules/size/api-state/size-hook";
import { createSlice } from "@reduxjs/toolkit";

const sizesSlice = createSlice({
    name: "size",
    initialState: {
        sizes: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearSizeState: (state) => {
            state.error = null;
            state.sizes = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllSizeFrontend.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllSizeFrontend.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(getAllSizeFrontend.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
             .addCase(getAllSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(getAllSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(deleteSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(deleteSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(addSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(addSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error;
            })
            .addCase(restoreSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(restoreSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(restoreSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(getSingleSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getSingleSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(getSingleSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(updateSize.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateSize.fulfilled, (state, action) => {
                state.isLoading = false;
                state.sizes = action.payload;
            })
            .addCase(updateSize.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error;
            });
    },
});

export const { clearSizeState } = sizesSlice.actions;
export default sizesSlice.reducer;

import {
    addColor,
    deleteColor,
    editColor,
    getAllColor,
    getAllColorForFrontend,
    getColorById,
    restoreColor,
} from "@/modules/color/api-state/color-hook";
import { createSlice } from "@reduxjs/toolkit";

const colorsSlice = createSlice({
    name: "color",
    initialState: {
        colors: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearColorState: (state) => {
            state.error = null;
            state.colors = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllColor.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllColor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(getAllColor.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error;
            })
            .addCase(deleteColor.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(deleteColor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(deleteColor.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(addColor.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(addColor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(addColor.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error;
            })
            .addCase(getColorById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(getColorById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(getColorById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(restoreColor.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(restoreColor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(restoreColor.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(editColor.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(editColor.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(editColor.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload || action.error;
            })
            .addCase(getAllColorForFrontend.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.colors = null;
            })
            .addCase(getAllColorForFrontend.fulfilled, (state, action) => {
                state.isLoading = false;
                state.colors = action.payload;
            })
            .addCase(getAllColorForFrontend.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            });
    },
});

export const { clearColorState } = colorsSlice.actions;
export default colorsSlice.reducer;

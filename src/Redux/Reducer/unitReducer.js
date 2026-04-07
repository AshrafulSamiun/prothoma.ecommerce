import {
    addUnits,
    deleteUnits,
    getAllUnits,
    getSingleUnits,
    reStoreUnit,
    updateUnit,
} from "../hook/unitHook";

const { createSlice } = require("@reduxjs/toolkit");

const unitSlice = createSlice({
    name: "unit",
    initialState: {
        unit: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearUnitState: (state) => {
            state.error = null;
            state.data = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllUnits.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(getAllUnits.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(getAllUnits.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(deleteUnits.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(deleteUnits.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(deleteUnits.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(addUnits.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(addUnits.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(addUnits.rejected, (state, action) => {
                state.error = action.payload || action.error;
                state.isLoading = false;
            })
            .addCase(getSingleUnits.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(getSingleUnits.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(getSingleUnits.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(reStoreUnit.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(reStoreUnit.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(reStoreUnit.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(updateUnit.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.unit = null;
            })
            .addCase(updateUnit.fulfilled, (state, action) => {
                state.isLoading = false;
                state.unit = action.payload;
            })
            .addCase(updateUnit.rejected, (state, action) => {
                state.error = action.payload || action.error;
                state.isLoading = false;
            });
    },
});

export const { clearUnitState } = unitSlice.actions;
export default unitSlice.reducer;

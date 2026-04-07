import { createSlice } from "@reduxjs/toolkit";
import {
    addNewLocation,
    adjust,
    deleteLocation,
    getAllCity,
    getAllCountry,
    getAllLocationWithTrush,
    getAllLocation,
    getAllState,
    getSingleLocation,
    restoreLocation,
    updateLocation,
} from "../hook/locationHook";

const locationSlice = createSlice({
    name: "location",
    initialState: {
        adjustment: null,
        country: null,
        state: null,
        city: null,
        locations: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearCountryState: (state) => {
            state.error = null;
            state.isLoading = false;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllCountry.pending, (state) => {
                state.country = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllCountry.fulfilled, (state, action) => {
                state.country = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllCountry.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllState.pending, (state) => {
                state.state = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllState.fulfilled, (state, action) => {
                state.state = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllState.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllCity.pending, (state) => {
                state.city = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllCity.fulfilled, (state, action) => {
                state.city = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllCity.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(addNewLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addNewLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(addNewLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllLocationWithTrush.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllLocationWithTrush.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllLocationWithTrush.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getAllLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(deleteLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(restoreLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(restoreLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(restoreLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(getSingleLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSingleLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(getSingleLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(updateLocation.pending, (state) => {
                state.locations = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateLocation.fulfilled, (state, action) => {
                state.locations = action.payload;
                state.isLoading = false;
            })
            .addCase(updateLocation.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            })
            .addCase(adjust.pending, (state) => {
                state.adjustment = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(adjust.fulfilled, (state, action) => {
                state.adjustment = action.payload;
                state.isLoading = false;
            })
            .addCase(adjust.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "something wents worng";
                state.isLoading = false;
            });
    },
});

export const { clearCountryState } = locationSlice.actions;
export default locationSlice.reducer;

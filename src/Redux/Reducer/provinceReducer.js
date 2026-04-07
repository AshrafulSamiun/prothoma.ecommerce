const { createSlice } = require("@reduxjs/toolkit");
const { provinceByCountry } = require("../hook/provinceHook");

const provinceSlice = createSlice({
    name: "province",
    initialState: {
        provinces: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearProvinceState: (state) => {
            state.error = null;
            state.provinces = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(provinceByCountry.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(provinceByCountry.fulfilled, (state, action) => {
                state.provinces = action.payload;
                state.isLoading = false;
            })
            .addCase(provinceByCountry.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error?.message || "Failed to load";
            });
    },
});

export const { clearProvinceState } = provinceSlice.actions;
export default provinceSlice.reducer;

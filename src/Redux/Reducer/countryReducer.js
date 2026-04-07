const { createSlice } = require("@reduxjs/toolkit");
const { getAllCountry } = require("../hook/countryHook");

const countrySlice = createSlice({
    name: "country",
    initialState: {
        countrys: null,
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
                state.countrys = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllCountry.fulfilled, (state, action) => {
                state.countrys = action.payload?.countries;
                state.isLoading = false;
            })
            .addCase(getAllCountry.rejected, (state, action) => {
                state.error = action.payload ? action.payload : action.error;
                state.isLoading = false;
            });
    },
});

export const { clearCountryState } = countrySlice.actions;
export default countrySlice.reducer

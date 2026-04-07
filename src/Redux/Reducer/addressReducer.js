const { createSlice } = require("@reduxjs/toolkit");
const {
    getShippingAddress,
    getBillingAddress,
    addAddress,
    getAllAddress,
    deleteAddress,
} = require("../hook/addressHook");

const addressSlice = createSlice({
    name: "address",
    initialState: {
        shippingAddress: null,
        billingAddress: null,
        address: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearAddressState: (state) => {
            state.billingAddress = null;
            state.shippingAddress = null;
            state.address = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getShippingAddress.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getShippingAddress.fulfilled, (state, action) => {
                state.shippingAddress = action.payload?.addresses;
                state.isLoading = false;
            })
            .addCase(getShippingAddress.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.isLoading = false;
            })
            .addCase(getBillingAddress.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getBillingAddress.fulfilled, (state, action) => {
                state.billingAddress = action.payload?.addresses;
                state.isLoading = false;
            })
            .addCase(getBillingAddress.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.isLoading = false;
            })
            .addCase(addAddress.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addAddress.fulfilled, (state, action) => {
                state.address = action.payload;
                state.isLoading = false;
            })
            .addCase(addAddress.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.isLoading = false;
            })
            .addCase(getAllAddress.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllAddress.fulfilled, (state, action) => {
                state.address = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllAddress.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.isLoading = false;
            })
            .addCase(deleteAddress.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteAddress.fulfilled, (state, action) => {
                state.address = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteAddress.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.isLoading = false;
            });
    },
});

export const { clearAddressState } = addressSlice.actions;
export default addressSlice.reducer;

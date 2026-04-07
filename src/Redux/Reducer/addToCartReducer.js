const { createSlice } = require("@reduxjs/toolkit");
const {
    addToCart,
    getAllCart,
    deleteAddToCart,
    incressCart,
    decressCart,
} = require("../hook/addToCartHook");

const cartSlice = createSlice({
    name: "cart",
    initialState: {
        carts: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearCartState: (state) => {
            state.error = null;
            state.carts = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addToCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.carts = null;
            })
            .addCase(addToCart.fulfilled, (state, action) => {
                state.carts = action.payload;
                state.isLoading = false;
            })
            .addCase(addToCart.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(getAllCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.carts = null;
            })
            .addCase(getAllCart.fulfilled, (state, action) => {
                state.carts = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllCart.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(deleteAddToCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.carts = null;
            })
            .addCase(deleteAddToCart.fulfilled, (state, action) => {
                state.carts = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteAddToCart.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(incressCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.carts = null;
            })
            .addCase(incressCart.fulfilled, (state, action) => {
                state.carts = action.payload;
                state.isLoading = false;
            })
            .addCase(incressCart.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(decressCart.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.carts = null;
            })
            .addCase(decressCart.fulfilled, (state, action) => {
                state.carts = action.payload;
                state.isLoading = false;
            })
            .addCase(decressCart.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            });
    },
});

export const { clearCartState } = cartSlice.actions;
export default cartSlice.reducer;

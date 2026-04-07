const { createSlice } = require("@reduxjs/toolkit");
const {
    addWishlist,
    getAllWishlist,
    removeWishlist,
    getAllWishlistByUser,
} = require("../hook/wishlistHook");

const wishlistSlice = createSlice({
    name: "wishlist",
    initialState: {
        wishlistDelete: null,
        wishlist: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearWishlistState: (state) => {
            state.error = null;
            state.wishlist = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addWishlist.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.wishlist = null;
            })
            .addCase(addWishlist.fulfilled, (state, action) => {
                state.isLoading = false;
                state.wishlist = action.payload;
            })
            .addCase(addWishlist.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllWishlist.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.wishlist = null;
            })
            .addCase(getAllWishlist.fulfilled, (state, action) => {
                state.isLoading = false;
                state.wishlist = action.payload;
            })
            .addCase(getAllWishlist.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            })
            .addCase(removeWishlist.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.wishlistDelete = null;
            })
            .addCase(removeWishlist.fulfilled, (state, action) => {
                state.isLoading = false;
                state.wishlistDelete = action.payload;
            })
            .addCase(removeWishlist.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            })
            .addCase(getAllWishlistByUser.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.wishlist = null;
            })
            .addCase(getAllWishlistByUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.wishlist = action.payload;
            })
            .addCase(getAllWishlistByUser.rejected, (state, action) => {
                state.error = action.payload;
                state.isLoading = false;
            });
    },
});

export const { clearWishlistState } = wishlistSlice.actions;
export default wishlistSlice.reducer;

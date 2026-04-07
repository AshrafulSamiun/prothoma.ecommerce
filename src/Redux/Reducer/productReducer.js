const { createSlice } = require("@reduxjs/toolkit");
const {
    getAllProduct,
    deleteProduct,
    singleProduct,
    addProduct,
    updateProduct,
    relatedProductsByCategory,
    getAllProductForFrontend,
    reStoreProduct,
} = require("../hook/productHook");

const productSlice = createSlice({
    name: "product",
    initialState: {
        units: null,
        categories: null,
        relatedProducts: null,
        product: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearProductState: (state) => {
            state.error = null;
            state.data = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(getAllProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(getAllProduct.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(deleteProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(deleteProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(deleteProduct.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(singleProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(singleProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(singleProduct.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(addProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.error = action.payload || action.error;
                state.isLoading = false;
            })
            .addCase(updateProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(updateProduct.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Trying to load data.";
                state.isLoading = false;
            })
            .addCase(relatedProductsByCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(relatedProductsByCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.relatedProducts = action.payload;
            })
            .addCase(relatedProductsByCategory.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(getAllProductForFrontend.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.product = null;
            })
            .addCase(getAllProductForFrontend.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(getAllProductForFrontend.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(reStoreProduct.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(reStoreProduct.fulfilled, (state, action) => {
                state.isLoading = false;
                state.product = action.payload;
            })
            .addCase(reStoreProduct.rejected, (state, action) => {
                state.error =
                    action.payload | action.error | "Trying to load data.";
                state.isLoading = false;
            });
    },
});

export const { clearProductState } = productSlice.actions;
export default productSlice.reducer;

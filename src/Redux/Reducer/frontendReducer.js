const { createSlice } = require("@reduxjs/toolkit");
const {
    latestProduct,
    bannerSlider,
    specialCategories,
    productByCategoryForFrontend,
    footerCategory,
    latestBlogForFrontend,
    brandsForFrontend,
    getCategories,
} = require("../hook/frontendHook");

const frontendSlice = createSlice({
    name: "frontend",
    initialState: {
        products: null,
        isLoading: false,
        error: null,
        banners: null,
        categories: null,
        categoriesProducts: null,
        footerCategories: null,
        blogs: null,
        brands: null,
        homeCategories: null,
    },
    reducers: {
        createFrontendState: (state) => {
            state.error = null;
            state.products = null;
            state.banners = null;
            state.categories = null;
            state.categoriesProducts = null;
            state.footerCategories = null;
            state.blogs = null;
            state.brands = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(latestProduct.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.products = null;
            })
            .addCase(latestProduct.fulfilled, (state, action) => {
                state.products = action.payload;
                state.isLoading = false;
            })
            .addCase(latestProduct.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(bannerSlider.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.banners = null;
            })
            .addCase(bannerSlider.fulfilled, (state, action) => {
                state.banners = action.payload;
                state.isLoading = false;
            })
            .addCase(bannerSlider.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(productByCategoryForFrontend.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.categoriesProducts = null;
            })
            .addCase(
                productByCategoryForFrontend.fulfilled,
                (state, action) => {
                    state.categoriesProducts = action.payload;
                    state.isLoading = false;
                }
            )
            .addCase(productByCategoryForFrontend.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(specialCategories.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.categories = null;
            })
            .addCase(specialCategories.fulfilled, (state, action) => {
                state.categories = action.payload;
                state.isLoading = false;
            })
            .addCase(specialCategories.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(footerCategory.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.footerCategories = null;
            })
            .addCase(footerCategory.fulfilled, (state, action) => {
                state.footerCategories = action.payload?.categories;
                state.isLoading = false;
            })
            .addCase(footerCategory.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(latestBlogForFrontend.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.blogs = null;
            })
            .addCase(latestBlogForFrontend.fulfilled, (state, action) => {
                state.blogs = action.payload?.latest_blogs;
                state.isLoading = false;
            })
            .addCase(latestBlogForFrontend.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(brandsForFrontend.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.brands = null;
            })
            .addCase(brandsForFrontend.fulfilled, (state, action) => {
                state.brands = action.payload?.brands;
                state.isLoading = false;
            })
            .addCase(brandsForFrontend.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(getCategories.pending, (state) => {
                state.error = null;
                state.isLoading = true;
                state.homeCategories = null;
            })
            .addCase(getCategories.fulfilled, (state, action) => {
                state.homeCategories = action.payload?.categories || action.payload;
                state.isLoading = false;
            })
            .addCase(getCategories.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            });
    },
});

export const { createFrontendState } = frontendSlice.actions;
export default frontendSlice.reducer;

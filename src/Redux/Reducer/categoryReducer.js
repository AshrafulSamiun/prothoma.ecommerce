import {
    addCategory,
    deleteCategory,
    getAllCategory,
    getAllCategoryforFrontend,
    getAllCategoryWithouttrashed,
    getCategoryById,
    reStoreCategory,
    updateCategory,
} from "../hook/categoryHook";

const { createSlice } = require("@reduxjs/toolkit");

const categorySlice = createSlice({
    name: "category",
    initialState: {
        categories: null,
        category: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearCategoryState: (state) => {
            state.error = null;
            state.data = null;
            state.categories = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.categories = null;
            })
            .addCase(getAllCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.categories = action.payload;
            })
            .addCase(getAllCategory.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(getAllCategoryWithouttrashed.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.categories = null;
            })
            .addCase(
                getAllCategoryWithouttrashed.fulfilled,
                (state, action) => {
                    state.isLoading = false;
                    state.categories = action.payload;
                }
            )
            .addCase(getAllCategoryWithouttrashed.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(deleteCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.category = null;
            })
            .addCase(deleteCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload;
            })
            .addCase(deleteCategory.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(addCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.category = null;
            })
            .addCase(addCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload;
            })
            .addCase(addCategory.rejected, (state, action) => {
                state.error = action.payload || action.error;
                state.isLoading = false;
            })
            .addCase(getCategoryById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.category = null;
            })
            .addCase(getCategoryById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload;
            })
            .addCase(getCategoryById.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(reStoreCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.category = null;
            })
            .addCase(reStoreCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload;
            })
            .addCase(reStoreCategory.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(updateCategory.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.category = null;
            })
            .addCase(updateCategory.fulfilled, (state, action) => {
                state.isLoading = false;
                state.category = action.payload;
            })
            .addCase(updateCategory.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(getAllCategoryforFrontend.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.categories = null;
            })
            .addCase(getAllCategoryforFrontend.fulfilled, (state, action) => {
                state.isLoading = false;
                state.categories = action.payload;
            })
            .addCase(getAllCategoryforFrontend.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            });
    },
});

export const { clearCategoryState } = categorySlice.actions;
export default categorySlice.reducer;

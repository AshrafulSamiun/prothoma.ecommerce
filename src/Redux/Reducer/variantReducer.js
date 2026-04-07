import {
    addImage,
    getVarientImage,
    addProductVariant,
    deleteProductVariant,
    getAllProductVariant,
    getAllProductVariantWithTrashed,
    getProductVariantById,
    getProductVariantByIdForFrontend,
    getSingleProductVariantById,
    getSingleProductVariantByIdForSupplier,
    restoreVariant,
    updateProductVariant,
} from "@/modules/product/server/Hooks/varient-hook";
import { createSlice } from "@reduxjs/toolkit";

const variantsSlice = createSlice({
    name: "size",
    initialState: {
        supplierVarient: null,
        variants: null,
        error: null,
        isLoading: false,
        variantImages: null,
    },
    reducers: {
        clearVariantState: (state) => {
            state.error = null;
            state.variants = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllProductVariant.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllProductVariant.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(getAllProductVariant.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
             .addCase(getAllProductVariantWithTrashed.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllProductVariantWithTrashed.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(getAllProductVariantWithTrashed.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(deleteProductVariant.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(deleteProductVariant.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(deleteProductVariant.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(addProductVariant.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addProductVariant.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(addProductVariant.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(getProductVariantById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getProductVariantById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(getProductVariantById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(getSingleProductVariantById.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getSingleProductVariantById.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(getSingleProductVariantById.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(getProductVariantByIdForFrontend.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(
                getProductVariantByIdForFrontend.fulfilled,
                (state, action) => {
                    state.isLoading = false;
                    state.variants = action.payload;
                }
            )
            .addCase(
                getProductVariantByIdForFrontend.rejected,
                (state, action) => {
                    state.isLoading = false;
                    state.error = action.error;
                }
            )
            .addCase(restoreVariant.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(restoreVariant.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(restoreVariant.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(getVarientImage.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getVarientImage.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variantImages = action.payload;
            })
            .addCase(getVarientImage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })

            .addCase(addImage.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addImage.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(addImage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(updateProductVariant.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(updateProductVariant.fulfilled, (state, action) => {
                state.isLoading = false;
                state.variants = action.payload;
            })
            .addCase(updateProductVariant.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.error;
            })
            .addCase(
                getSingleProductVariantByIdForSupplier.pending,
                (state) => {
                    state.isLoading = true;
                    state.error = null;
                }
            )
            .addCase(
                getSingleProductVariantByIdForSupplier.fulfilled,
                (state, action) => {
                    state.isLoading = false;
                    state.supplierVarient = action.payload;
                }
            )
            .addCase(
                getSingleProductVariantByIdForSupplier.rejected,
                (state, action) => {
                    state.isLoading = false;
                    state.error = action.error;
                }
            );
    },
});

export const { clearVariantState } = variantsSlice.actions;
export default variantsSlice.reducer;

import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Reducer/authReducer";
import productReducer from "./Reducer/productReducer";
import categoryReducer from "./Reducer/categoryReducer";
import unitReducer from "./Reducer/unitReducer";
import colorReducer from "./Reducer/colorReducer";
import sizeReducer from "./Reducer/sizeReducer";
import variantReducer from "./Reducer/variantReducer";
import addToCartReducer from "./Reducer/addToCartReducer";
import wishlistReducer from "./Reducer/wishlistReducer";
import countryReducer from "./Reducer/countryReducer";
import provinceReducer from "./Reducer/provinceReducer";
import addressReducer from "./Reducer/addressReducer";
import orderReducer from "./Reducer/orderReducer";
import frontendReducer from "./Reducer/frontendReducer";
import blogReducer from "./Reducer/blogReducer";
import qaReducer from "./Reducer/q&aReducer";
import filterReducer from "./sidebarSlice";
import reviewReducer from "./Reducer/reviewReducer";
import brandsReducer from "./Reducer/brandsReducer";
import suppliersReducer from "./Reducer/suppliersReducer";
import locationReducer from "./Reducer/locationReducer";
import purchaseReducer from "./Reducer/purchaseReducer";
import purchaseReturnReducer from "./Reducer/purchaseReturnReducer";

export const store = configureStore({
    reducer: {
        auth: authReducer,
        product: productReducer,
        category: categoryReducer,
        unit: unitReducer,
        color: colorReducer,
        size: sizeReducer,
        variant: variantReducer,
        cart: addToCartReducer,
        wishlist: wishlistReducer,
        country: countryReducer,
        province: provinceReducer,
        address: addressReducer,
        order: orderReducer,
        frontend: frontendReducer,
        blog: blogReducer,
        filter: filterReducer,
        qa: qaReducer,
        review: reviewReducer,
        brands: brandsReducer,
        suppliers: suppliersReducer,
        location: locationReducer,
        purchase: purchaseReducer,
        purchaseReturn: purchaseReturnReducer,
    },
});

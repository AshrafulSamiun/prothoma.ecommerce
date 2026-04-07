// store/filterSlice.js
import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
    name: "filter",
    initialState: {
        min_price: null,
        max_price: null,
        color: null,
        category_id: null,
        search: null,
        min_rating: null,
        per_page: null,
        isOpen: false,
        token:
            typeof window !== "undefined"
                ? localStorage.getItem("token")
                : null,
    },
    reducers: {
        setColor: (state, action) => {
            state.color = action.payload;
        },
        setCategory: (state, action) => {
            state.category_id = action.payload;
        },
        setSearch: (state, action) => {
            state.search = action.payload;
        },
        setMaxPrice: (state, action) => {
            state.max_price = action.payload;
        },
        setMinPrice: (state, action) => {
            state.min_price = action.payload;
        },
        setRating: (state, action) => {
            state.min_rating = action.payload;
        },
        setPerPage: (state, action) => {
            state.per_page = action.payload;
        },
        setToken: (state, action) => {
            state.token = action.payload;
        },
        toggleSidebar: (state, action) => {
            state.isOpen = !state.isOpen;
        },
        clearFilter: (state) => {
            state.color = null;
            state.category_id = null;
        },
    },
});

export const {
    setColor,
    setCategory,
    setSearch,
    clearFilter,
    setMaxPrice,
    setMinPrice,
    setRating,
    setPerPage,
    setToken,
    toggleSidebar,
} = filterSlice.actions;
export default filterSlice.reducer;

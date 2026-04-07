import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const latestProduct = createAsyncThunk(
    "frontend/latestProduct",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/latest-products`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const bannerSlider = createAsyncThunk(
    "frontend/bannerSlider",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/home/sliders`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const specialCategories = createAsyncThunk(
    "frontend/specialCategories",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/special-categories`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const productByCategoryForFrontend = createAsyncThunk(
    "frontend/productByCategoryForFrontend",
    async (id, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/products-by-category/${id}`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const footerCategory = createAsyncThunk(
    "frontend/footerCategory",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/footer-categories`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const latestBlogForFrontend = createAsyncThunk(
    "frontend/latestBlogForFrontend",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/latest-blogs`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const brandsForFrontend = createAsyncThunk(
    "frontend/brandsForFrontend",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/brands`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

export const getCategories = createAsyncThunk(
    "frontend/getCategories",
    async (_, { rejectWithValue }) => {
        const res = await fetch(`${baseURL}/product-categories`, {
            method: "GET",
            headers: { "Content-Type": "application/json" },
        });
        const data = await res.json();
        return data;
    }
);

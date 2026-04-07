import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllProduct = createAsyncThunk(
    "product/getproduct",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/product-bundles/with-trashed?page=${page}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getAllProductForFrontend = createAsyncThunk(
    "product/getAllProductForFrontend",
    async (
        {
            page = 1,
            per_page = 10,
            category_id,
            search,
            color,
            min_price,
            max_price,
            min_rating,
            sort,
        },
        { rejectWithValue }
    ) => {
        try {
            // Build query params dynamically
            const params = new URLSearchParams({
                page: page.toString(),
                per_page: per_page.toString(),
            });

            if (category_id) params.append("category_id", category_id);
            if (search) params.append("search", search);
            if (color) params.append("color", color);
            if (min_price) params.append("min_price", min_price);
            if (max_price) params.append("max_price", max_price);
            if (min_rating) params.append("min_rating", min_rating);
            if (sort) params.append("sort", sort);

            const res = await fetch(
                `${baseURL}/all-product?${params.toString()}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message || "Something went wrong");
        }
    }
);

export const deleteProduct = createAsyncThunk(
    "product/deleteProduct",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/products/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const singleProduct = createAsyncThunk(
    "product/singleProduct",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/product-bundles/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addProduct = createAsyncThunk(
    "product/addProduct",
    async (value, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/products`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: value,
            });

            const data = await res.json();
            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const updateProduct = createAsyncThunk(
    "product/updateProduct",
    async ({ id, value }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            value.append("_method", "PUT");

            const res = await fetch(`${baseURL}/products/${id}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: value,
            });

            const data = await res.json();
            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const relatedProductsByCategory = createAsyncThunk(
    "product/relatedProductsByCategory",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/products-by-category/${id}`, {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const reStoreProduct = createAsyncThunk(
    "product/reStoreProduct",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/product-bundles/${id}/restore`,
                {
                    method: "POST",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            dispatch(getAllProduct());
            dispatch(getAllProductForFrontend());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

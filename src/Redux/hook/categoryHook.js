import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllCategory = createAsyncThunk(
    "product/getAllCategory",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/categories/with-trashed?page=${page}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const deleteCategory = createAsyncThunk(
    "product/deleteProduct",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/categories/${id}`, {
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
            return rejectWithValue(error);
        }
    }
);

export const addCategory = createAsyncThunk(
    "product/addCategory",
    async (inpitValue, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/categories`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: inpitValue,
            });

            const data = await res.json();
            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getCategoryById = createAsyncThunk(
    "product/getCategoryById",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/categories/${id}`, {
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
            return rejectWithValue(error);
        }
    }
);

export const reStoreCategory = createAsyncThunk(
    "product/reStoreCategory",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/categories/${id}/restore`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            dispatch(getAllCategory());
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const updateCategory = createAsyncThunk(
    "product/updateCategory",
    async ({ id, input }, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            input.append("_method", "PUT");

            const res = await fetch(`${baseURL}/categories/${id}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: input,
            });

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();
            dispatch(getAllCategory());
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getAllCategoryWithouttrashed = createAsyncThunk(
    "product/getAllCategoryWithouttrashed",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/categories`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getAllCategoryforFrontend = createAsyncThunk(
    "product/getAllCategoryforFrontend",
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch(`${baseURL}/product-categories`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

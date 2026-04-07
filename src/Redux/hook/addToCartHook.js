import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllCart = createAsyncThunk(
    "cart/getAllCart",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/cart`, {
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
            rejectWithValue(error.message);
        }
    }
);

export const addToCart = createAsyncThunk(
    "cart/addToCart",
    async (input, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/cart/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            await dispatch(getAllCart());
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const deleteAddToCart = createAsyncThunk(
    "cart/deleteAddToCart",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/cart/remove/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            dispatch(getAllCart());
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const incressCart = createAsyncThunk(
    "cart/incressCart",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/cart/item/${id}/increase`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            dispatch(getAllCart());
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const decressCart = createAsyncThunk(
    "cart/decressCart",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/cart/item/${id}/increase`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            dispatch(getAllCart());
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

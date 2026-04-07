import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const addWishlist = createAsyncThunk(
    "wishlist/addWishlist",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/wishlist/add`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ product_id: id }),
            });

            if (!res.ok) {
                throw new Error("Failed to fetch wishlist");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const getAllWishlist = createAsyncThunk(
    "wishlist/getAllWishlist",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/wishlist`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch wishlist");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const getAllWishlistByUser = createAsyncThunk(
    "wishlist/getAllWishlistByUser",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/user/wishlist`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch wishlist");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

export const removeWishlist = createAsyncThunk(
    "wishlist/removeWishlist",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/wishlist/remove/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch wishlist");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

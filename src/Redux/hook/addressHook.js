import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getShippingAddress = createAsyncThunk(
    "address/getShippingAddress",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/users/${id}/shipping_address`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await res.json();

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getBillingAddress = createAsyncThunk(
    "address/getBillingAddress",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/users/${id}/billing_address`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getAllAddress = createAsyncThunk(
    "address/getAllAddress",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/users/${id}/addresses`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addAddress = createAsyncThunk(
    "address/addAddress",
    async (input, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/addresses`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            if (!res.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await res.json();
            dispatch(getBillingAddress());
            dispatch(getShippingAddress());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteAddress = createAsyncThunk(
    "address/deleteAddress",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/addresses/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch address");
            }

            const data = await res.json();

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

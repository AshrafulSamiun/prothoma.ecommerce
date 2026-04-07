import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const addOrder = createAsyncThunk(
    "order/addOrder",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/checkout`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: input,
            });

            if (!res.ok) {
                throw new Error("Failed to fetch orders");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const makePayment = createAsyncThunk(
    "order/makePayment",
    async ({ id, input }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/payment/${id}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: input,
            });

            console.log({ res });

            if (!res.ok) {
                throw new Error("Failed to fetch orders");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getAllOrders = createAsyncThunk(
    "order/getAllOrders",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/orders`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const getSingleOrder = createAsyncThunk(
    "order/getSingleOrder",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/orders/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const updateOrder = createAsyncThunk(
    "order/updateOrder",
    async ({ id, input }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/orders/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const cancelOrder = createAsyncThunk(
    "order/cancelOrder",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/orders/${id}/cancel`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

export const getUserOrders = createAsyncThunk(
    "order/getUserOrders",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/user/orders`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    },
);

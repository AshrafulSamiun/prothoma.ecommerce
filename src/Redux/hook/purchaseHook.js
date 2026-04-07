import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";
import { toast } from "sonner";

export const getAllPurchase = createAsyncThunk(
    "purchase/getAllPurchase",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/purchases`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch province");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addPurchase = createAsyncThunk(
    "purchase/addPurchase",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/purchases`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            if (!res.ok) {
                throw new Error("Failed to fetch province");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteParchase = createAsyncThunk(
    "purchase/deleteParchase",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/purchases/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            console.log(data);
            if (data?.success === false) {
                toast.error(data?.message);
                dispatch(getAllPurchase());
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getProductBySuppliers = createAsyncThunk(
    "purchase/getProductBySuppliers",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/supplier-products/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            console.log(data);
            if (data?.success === false) {
                toast.error(data?.message);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getSinglePurchase = createAsyncThunk(
    "purchase/getSinglePurchase",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/purchases/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            const data = await res.json();
            console.log(data);
            if (data?.success === false) {
                toast.error(data?.message);
            }

            return data?.data ? data : { success: true, data };
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const updatePurchase = createAsyncThunk(
    "purchase/updatePurchase",
    async ({ id, input }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/purchases/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            if (!res.ok) {
                throw new Error("Failed to update purchase");
            }

            const data = await res.json();

            if (data?.success === false) {
                toast.error(data?.message);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

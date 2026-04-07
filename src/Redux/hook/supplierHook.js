import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const addSupplier = createAsyncThunk(
    "supplier/addSupplier",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/suppliers`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: input,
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

export const getAllSupplierWithTrush = createAsyncThunk(
    "supplier/getAllSupplierWithTrush",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/suppliers/with-trashed?page=${page}`, {
                method: "GET",
                headers: {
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
    }
);

export const deleteSupplier = createAsyncThunk(
    "supplier/deleteSupplier",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/suppliers/${id}`, {
                method: "DELETE",
                headers: {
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
    }
);

export const restoreSupplier = createAsyncThunk(
    "supplier/restoreSupplier",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/suppliers/${id}/restore`, {
                method: "POST",
                headers: {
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
    }
);

export const getSingleSupplier = createAsyncThunk(
    "supplier/getSingleSupplier",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/suppliers/${id}`, {
                method: "GET",
                headers: {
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
    }
);

export const updateSupplier = createAsyncThunk(
    "supplier/updateSupplier",
    async ({ id, input }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            
            input.append("_method", "PUT");

            const res = await fetch(`${baseURL}/suppliers/${id}`, {
                method: "POST",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: input,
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
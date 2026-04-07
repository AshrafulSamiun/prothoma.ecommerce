import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllUnits = createAsyncThunk(
    "product/getAllUnits",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/units/with-trashed?page=${page}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch units");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteUnits = createAsyncThunk(
    "product/deletUnit",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/units/${id}`, {
                method: "DELETE",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch units");
            }

            const data = await res.json();

            await dispatch(getAllUnits());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addUnits = createAsyncThunk(
    "product/addUnit",
    async (value, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/units`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(value),
            });

            const data = await res.json();
            if (!res.ok) {
                return rejectWithValue(data);
            }

            await dispatch(getAllUnits());
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const getSingleUnits = createAsyncThunk(
    "product/getSingleUnits",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/units/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch units");
            }

            const data = await res.json();

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const reStoreUnit = createAsyncThunk(
    "product/reStoreUnit",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/units/${id}/restore`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch units");
            }

            const data = await res.json();
            dispatch(getAllUnits());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const updateUnit = createAsyncThunk(
    "product/updateUnit",
    async ({ id, input }, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/units/${id}`, {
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

            dispatch(getAllUnits());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

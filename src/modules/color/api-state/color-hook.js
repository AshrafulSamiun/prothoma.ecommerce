import { baseURL } from "@/Redux/hook/authHook";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllColor = createAsyncThunk(
    "color/getColor",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/colors/with-trashed?page=${page}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch colors");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getAllColorForFrontend = createAsyncThunk(
    "color/getAllColorForFrontend",
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch(`${baseURL}/colors`, {
                method: "GET",
            });

            if (!res.ok) {
                throw new Error("Failed to fetch colors");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const deleteColor = createAsyncThunk(
    "color/deleteColor",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/colors/${id}`, {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch colors");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addColor = createAsyncThunk(
    "color/addColor",
    async (value, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/colors`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(value),
            });

            const data = await res.json();
            if (!res.ok) return rejectWithValue(data);

            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getColorById = createAsyncThunk(
    "color/getColorById",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/colors/${id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Failed to fetch size");

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const restoreColor = createAsyncThunk(
    "color/restoreColor",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/colors/${id}/restore`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Failed to fetch size");

            const data = await res.json();
            dispatch(getAllColor());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const editColor = createAsyncThunk(
    "color/editColor",
    async ({ id, input }, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/colors/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            const data = await res.json();

            if (!res.ok) return rejectWithValue(data);

            dispatch(getAllColor());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

import { baseURL } from "@/Redux/hook/authHook";
import { createAsyncThunk } from "@reduxjs/toolkit";

export const getAllSize = createAsyncThunk(
    "size/getSize",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `${baseURL}/sizes/with-trashed?page=${page}`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) throw new Error("Failed to fetch size");

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);
export const getAllSizeFrontend = createAsyncThunk(
    "size/getAllSizeFrontend",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(
                `${baseURL}/sizes`,
                {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            if (!res.ok) throw new Error("Failed to fetch size");

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);


export const deleteSize = createAsyncThunk(
    "size/deleteSize",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/sizes/${id}`, {
                method: "DELETE",
                headers: {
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

export const addSize = createAsyncThunk(
    "size/addSize",
    async (value, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/sizes`, {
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

export const restoreSize = createAsyncThunk(
    "size/restoreSize",
    async (id, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/sizes/${id}/restore`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) throw new Error("Failed to fetch size");

            const data = await res.json();
            dispatch(getAllSize());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getSingleSize = createAsyncThunk(
    "size/getSingleSize",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/sizes/${id}`, {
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

export const updateSize = createAsyncThunk(
    "size/updateSize",
    async ({ id, input }, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");
            const res = await fetch(`${baseURL}/sizes/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(input),
            });

            const data = await res.json();
            if (!res.ok) return rejectWithValue(data);
            dispatch(getAllSize());
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

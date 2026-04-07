import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const addBlog = createAsyncThunk(
    "blog/addBlog",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/blogs`, {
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

export const getAllBlogForFrontend = createAsyncThunk(
    "blog/getAllBlogForFrontend",
    async (_, { rejectWithValue }) => {
        try {
            const res = await fetch(`${baseURL}/blogs`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch blog");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getAllBlog = createAsyncThunk(
    "blog/getAllBlog",
    async (page = 1, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/blogs/with-trashed?page=${page}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch blog");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const getSingleBlog = createAsyncThunk(
    "blog/getSingleBlog",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/blogs/${id}`, {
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
    }
);

export const deleteBlogs = createAsyncThunk(
    "blog/deleteBlogs",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/blogs/${id}`, {
                method: "DELETE",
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
    }
);

export const updateBlogs = createAsyncThunk(
    "blog/updateBlogs",
    async ({ id, input }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");
            const isFormData = input instanceof FormData;
            const headers = {
                Authorization: `Bearer ${token}`,
            };

            if (!isFormData) {
                headers["Content-Type"] = "application/json";
            }

            if (isFormData && !input.has("_method")) {
                input.append("_method", "PUT");
            }

            const res = await fetch(`${baseURL}/blogs/${id}`, {
                method: isFormData ? "POST" : "PUT",
                headers,
                body: isFormData ? input : JSON.stringify(input),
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

export const restoreBlog = createAsyncThunk(
    "blog/restoreBlog",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/blogs/${id}/restore`, {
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

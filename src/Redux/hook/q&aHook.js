import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllQuestion = createAsyncThunk(
    "q&a/getAllQuestion",
    async (id, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/product_questions/${id}`, {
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
            return data?.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

export const addQuestion = createAsyncThunk(
    "q&a/addQuestion",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/product_question`, {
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

export const addAnswer = createAsyncThunk(
    "q&a/addAnswer",
    async ({ answer, id }, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/product_question/${id}/answer`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ answer }),
                }
            );

            if (!res.ok) {
                throw new Error("Failed to fetch province");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            return rejectWithValue(data?.message || "Failed to add answer");
        }
    }
);

export const changeStatus = createAsyncThunk(
    "q&a/changeStatus",
    async ({ id, status }, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(
                `${baseURL}/product/question/${id}/change-status`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({ status }),
                }
            );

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

import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const getAllCountry = createAsyncThunk(
    "country/getAllCountry",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/countries`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
            });

            if (!res.ok) {
                throw new Error("Failed to fetch categories");
            }

            const data = await res.json();
            return data;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

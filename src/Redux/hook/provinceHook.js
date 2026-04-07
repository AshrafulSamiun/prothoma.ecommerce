import { createAsyncThunk } from "@reduxjs/toolkit";
import { baseURL } from "./authHook";

export const provinceByCountry = createAsyncThunk(
    "province/provinceByCountry",
    async (id = "1", { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/provinces/by-country/${id}`, {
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
            return data?.provinces;
        } catch (error) {
            rejectWithValue(error.message);
        }
    }
);

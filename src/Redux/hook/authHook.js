import { createAsyncThunk } from "@reduxjs/toolkit";
import { toast } from "sonner";
import { setToken } from "../sidebarSlice";

//export const baseURL = "https://ecomdemo1.cloudestatetech.com/api";
export const baseURL = "http://localhost:8000/api";

export const registerUser = createAsyncThunk(
    "auth/registerUser",
    async (userData, { rejectWithValue }) => {
        try {
            const res = await fetch(
               // "https://ecomdemo1.cloudestatetech.com/api/register",
                 "http://localhost:8000/api/register",
                {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(userData),
                }
            );
            const data = res.json();
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const loginUser = createAsyncThunk(
    "auth/loginUser",
    async (userData, { rejectWithValue, dispatch }) => {
        try {
            const res = await fetch(`${baseURL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(userData),
            });
            const data = await res.json();
            dispatch(setToken(data.token));
            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const checkUser = createAsyncThunk(
    "auth/checkUser",
    async (_, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/auth/check`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });
            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const changePassword = createAsyncThunk(
    "auth/changePassword",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/password/change`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token ? `Bearer ${token}` : "",
                },
                body: JSON.stringify(input),
            });
            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const addPhoto = createAsyncThunk(
    "auth/addPhoto",
    async (formData, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/profile/image`, {
                method: "POST",
                headers: {
                    Authorization: token ? `Bearer ${token}` : "",
                },
                body: formData,
            });
            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const changeProfile = createAsyncThunk(
    "auth/changeProfile",
    async (input, { rejectWithValue }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/profile/update`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token ? `Bearer ${token}` : "",
                },
                body: JSON.stringify(input),
            });
            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            return data;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

export const logoutUser = createAsyncThunk(
    "auth/logoutUser",
    async (_, { rejectWithValue, dispatch }) => {
        try {
            const token = localStorage.getItem("token");

            const res = await fetch(`${baseURL}/logout`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: token ? `Bearer ${token}` : "",
                },
            });

            const data = await res.json();

            if (!res.ok) {
                return rejectWithValue(data);
            }

            localStorage.removeItem("token");

            return data;
        } catch (error) {
            localStorage.removeItem("token");
            return rejectWithValue({
                message: "Logout failed",
            });
        }
    }
);

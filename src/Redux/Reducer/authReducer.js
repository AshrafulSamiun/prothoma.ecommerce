const { createSlice } = require("@reduxjs/toolkit");
const {
    registerUser,
    loginUser,
    logoutUser,
    checkUser,
    changePassword,
    changeProfile,
    addPhoto,
} = require("../hook/authHook");

const authSlice = createSlice({
    name: "auth",
    initialState: { user: null, isLoading: false, error: null },
    reducers: {
        clearAuthState: (state) => {
            state.error = null;
            state.data = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(registerUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(loginUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(loginUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(loginUser.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(logoutUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(logoutUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(logoutUser.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(checkUser.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(checkUser.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(checkUser.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(changePassword.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(changePassword.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(changePassword.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(changeProfile.pending, (state) => {
                state.isLoading = true;
                state.error = null;
                state.user = null;
            })
            .addCase(changeProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(changeProfile.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            })
            .addCase(addPhoto.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addPhoto.fulfilled, (state, action) => {
                state.isLoading = false;
                state.user = action.payload;
            })
            .addCase(addPhoto.rejected, (state, action) => {
                state.error = action.error;
                state.isLoading = false;
            });
    },
});

export const { clearAuthState } = authSlice.actions;
export default authSlice.reducer;

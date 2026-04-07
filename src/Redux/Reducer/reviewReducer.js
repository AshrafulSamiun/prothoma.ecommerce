const { createSlice } = require("@reduxjs/toolkit");
const { addReview, getAllReview, changeStatus } = require("../hook/reviewHook");

const reviewSlice = createSlice({
    name: "review",
    initialState: {
        results: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearReviewState: (state) => {
            state.error = null;
            state.results = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addReview.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(addReview.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(addReview.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error || "Faild to fetch";
            })
            .addCase(getAllReview.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(getAllReview.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload?.reviews;
            })
            .addCase(getAllReview.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error || "Faild to fetch";
            })
            .addCase(changeStatus.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(changeStatus.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload?.reviews;
            })
            .addCase(changeStatus.rejected, (state, action) => {
                state.isLoading = false;
                state.error =
                    action.payload || action.error || "Faild to fetch";
            });
    },
});

export const { clearReviewState } = reviewSlice.actions;
export default reviewSlice.reducer;

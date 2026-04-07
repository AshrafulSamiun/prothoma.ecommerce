const { createSlice } = require("@reduxjs/toolkit");
const {
    addQuestion,
    getAllQuestion,
    addAnswer,
    changeStatus,
} = require("../hook/q&aHook");

const qAndASlice = createSlice({
    name: "q&a",
    initialState: {
        results: null,
        error: null,
        isLoading: false,
    },
    reducers: {
        clearQAState: (state) => {
            state.error = null;
            state.results = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addQuestion.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addQuestion.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(addQuestion.rejected, (state, action) => {
                state.error = action.payload | action.error | "Failed to load";
                state.isLoading = false;
            })
            .addCase(getAllQuestion.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllQuestion.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(getAllQuestion.rejected, (state, action) => {
                state.error = action.payload | action.error | "Failed to load";
                state.isLoading = false;
            })
            .addCase(addAnswer.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addAnswer.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(addAnswer.rejected, (state, action) => {
                state.error = action.payload | action.error | "Failed to load";
                state.isLoading = false;
            })
            .addCase(changeStatus.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(changeStatus.fulfilled, (state, action) => {
                state.isLoading = false;
                state.results = action.payload;
            })
            .addCase(changeStatus.rejected, (state, action) => {
                state.error = action.payload | action.error | "Failed to load";
                state.isLoading = false;
            });
    },
});

export const { clearQAState } = qAndASlice.actions;
export default qAndASlice.reducer;

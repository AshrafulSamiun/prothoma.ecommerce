const { createSlice } = require("@reduxjs/toolkit");
const {
    addBlog,
    getAllBlog,
    getSingleBlog,
    deleteBlogs,
    updateBlogs,
    getAllBlogForFrontend,
    restoreBlog,
} = require("../hook/blogHook");

const blogSlice = createSlice({
    name: "blog",
    initialState: {
        blogs: null,
        adminBlogs: [],
        currentBlog: null,
        pagination: null,
        delete: null,
        isLoading: false,
        error: null,
    },
    reducers: {
        clearBlogState: (state) => {
            state.blogs = null;
            state.adminBlogs = [];
            state.currentBlog = null;
            state.pagination = null;
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addBlog.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(addBlog.fulfilled, (state, action) => {
                state.currentBlog = action.payload?.blog || null;
                state.isLoading = false;
            })
            .addCase(addBlog.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(getAllBlog.pending, (state) => {
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllBlog.fulfilled, (state, action) => {
                state.adminBlogs = action.payload?.blogs || [];
                state.pagination = action.payload?.pagination || null;
                state.isLoading = false;
            })
            .addCase(getAllBlog.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(getSingleBlog.pending, (state) => {
                state.currentBlog = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getSingleBlog.fulfilled, (state, action) => {
                state.currentBlog = action.payload?.blog || null;
                state.isLoading = false;
            })
            .addCase(getSingleBlog.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(deleteBlogs.pending, (state) => {
                state.delete = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(deleteBlogs.fulfilled, (state, action) => {
                state.delete = action.payload;
                state.isLoading = false;
            })
            .addCase(deleteBlogs.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(updateBlogs.pending, (state) => {
                state.delete = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(updateBlogs.fulfilled, (state, action) => {
                state.currentBlog = action.payload?.blog || null;
                state.delete = action.payload;
                state.isLoading = false;
            })
            .addCase(updateBlogs.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(restoreBlog.pending, (state) => {
                state.delete = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(restoreBlog.fulfilled, (state, action) => {
                state.delete = action.payload;
                state.isLoading = false;
            })
            .addCase(restoreBlog.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            })
            .addCase(getAllBlogForFrontend.pending, (state) => {
                state.blogs = null;
                state.error = null;
                state.isLoading = true;
            })
            .addCase(getAllBlogForFrontend.fulfilled, (state, action) => {
                state.blogs = action.payload?.data || [];
                state.isLoading = false;
            })
            .addCase(getAllBlogForFrontend.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Load to failed.";
                state.isLoading = false;
            });
    },
});

export const { clearBlogState } = blogSlice.actions;
export default blogSlice.reducer;

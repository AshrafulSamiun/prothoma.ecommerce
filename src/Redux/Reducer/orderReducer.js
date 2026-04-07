const { createSlice } = require("@reduxjs/toolkit");
const {
    addOrder,
    cancelOrder,
    getAllOrders,
    getSingleOrder,
    getUserOrders,
    makePayment,
    updateOrder,
} = require("../hook/orderHook");

const orderSlice = createSlice({
    name: "order",
    initialState: {
        orders: null,
        currentOrder: null,
        error: null,
        loading: false,
    },
    reducers: {
        clearOrderState: (state) => {
            state.error = null;
            state.orders = null;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(addOrder.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(addOrder.fulfilled, (state, action) => {
                state.orders = action.payload;
                state.loading = false;
            })
            .addCase(addOrder.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(makePayment.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(makePayment.fulfilled, (state, action) => {
                state.orders = action.payload;
                state.loading = false;
            })
            .addCase(makePayment.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(getAllOrders.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(getAllOrders.fulfilled, (state, action) => {
                state.orders = action.payload;
                state.loading = false;
            })
            .addCase(getAllOrders.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(getSingleOrder.pending, (state) => {
                state.error = null;
                state.currentOrder = null;
                state.loading = true;
            })
            .addCase(getSingleOrder.fulfilled, (state, action) => {
                state.currentOrder = action.payload;
                state.loading = false;
            })
            .addCase(getSingleOrder.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(updateOrder.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(updateOrder.fulfilled, (state, action) => {
                state.currentOrder = action.payload;
                state.loading = false;
            })
            .addCase(updateOrder.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(cancelOrder.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(cancelOrder.fulfilled, (state, action) => {
                state.currentOrder = action.payload;
                state.loading = false;
            })
            .addCase(cancelOrder.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            })
            .addCase(getUserOrders.pending, (state) => {
                state.error = null;
                state.loading = true;
            })
            .addCase(getUserOrders.fulfilled, (state, action) => {
                state.orders = action.payload;
                state.loading = false;
            })
            .addCase(getUserOrders.rejected, (state, action) => {
                state.error =
                    action.payload || action.error || "Failed to load";
                state.loading = false;
            });
    },
});

export const { clearOrderState } = orderSlice.actions;
export default orderSlice.reducer;

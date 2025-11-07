import { createSlice } from "@reduxjs/toolkit";
import { isString, type TError, type TLoading, type TOrderItem } from "@types";
import actPlaceOrder from "./actions/actPlaceOrder";
import actGetPlacedOrders from "./actions/actGetPlacedOrders";

interface IOrdersSlice {
  orderList : TOrderItem[];
  loading: TLoading;
  error: TError;
}

const initialState: IOrdersSlice = {
  orderList: [],
  loading: "idle",
  error: null
};

const ordersSlice = createSlice({
  name: "orders",
  initialState,
  reducers: {
    resetOrderStatus: (state) => {
      state.loading = "idle";
      state.orderList = [];
    }
  },
  extraReducers: (builder) => {
    // place orders
    builder.addCase(actPlaceOrder.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    builder.addCase(actPlaceOrder.fulfilled, (state) => {
      state.loading = "fulfilled";
    })
    builder.addCase(actPlaceOrder.rejected, (state, action) => {
      state.loading = "rejected";
      if(isString(action.payload)) {
        state.error = action.payload;
      }
    })

    // Get placed orders
    builder.addCase(actGetPlacedOrders.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    builder.addCase(actGetPlacedOrders.fulfilled, (state, action) => {
      state.loading = "fulfilled";
      state.orderList = action.payload;
    })
    builder.addCase(actGetPlacedOrders.rejected, (state, action) => {
      state.loading = "rejected";
      if(isString(action.payload)) {
        state.error = action.payload;
      }
    })
  }
})

export { actPlaceOrder, actGetPlacedOrders };
export const { resetOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;
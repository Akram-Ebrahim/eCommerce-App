import { type TProduct, type TError, type TLoading, isString } from "@types";
import { createSlice } from "@reduxjs/toolkit";
import actGetProductsByCatPrefix from "./actions/actGetProductsByCatPrefix";

interface IProductsState {
  records: TProduct[];
  loading: TLoading;
  error: TError;
}

const initialState: IProductsState = {
  records: [],
  loading: "idle",
  error: null
}

const productsSlice = createSlice({
  name: "Products",
  initialState,
  reducers: {
    cleanUpProductsRecords: (state) => {
      state.records = [];
    }
  },
  extraReducers: (bulider) => {
    bulider.addCase(actGetProductsByCatPrefix.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    bulider.addCase(actGetProductsByCatPrefix.fulfilled, (state, action) => {
      state.loading = "fulfilled";
      state.records = action.payload;
    })
    bulider.addCase(actGetProductsByCatPrefix.rejected, (state, action) => {
      state.loading = "rejected";
      if(isString(action.payload)) {
        state.error = action.payload;
      }
    })
  }
})

export const { cleanUpProductsRecords } = productsSlice.actions;
export { actGetProductsByCatPrefix };
export default productsSlice.reducer;
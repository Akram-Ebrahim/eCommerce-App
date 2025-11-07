import type { RootState } from "@store";
import type { TProduct } from "@types";
import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { axiosErrorHandler } from "@utils";

const actGetProductsByItems = createAsyncThunk("cart/actGetProductsByItems", async (_,thunkAPI) => {
  const { rejectWithValue, getState, fulfillWithValue, signal } = thunkAPI;  
  const { cart } = getState() as RootState;
  const itemsId = Object.keys(cart.items);
  
  if (!itemsId.length) {
    return fulfillWithValue([]);
  }

  try {
    const concatenatedItemsId = itemsId.map(el => `id=${el}`).join("&");
    const response = await axios.get<TProduct[]>(`/products?${concatenatedItemsId}`, {
      signal
    });
    return response.data;
  } catch (error) {
    return rejectWithValue(axiosErrorHandler(error));
  }
})

export default actGetProductsByItems;
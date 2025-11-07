import { createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import type { TProduct } from "@types";
import { axiosErrorHandler } from "@utils";
import type { RootState } from "@store/index";

type TResponse = TProduct[];
type TDataType = "productsFullInfo" | "productIds"

const actGetWishlist = createAsyncThunk('wishlist/actGetWishlist', async (dataType: TDataType, thunkAPI) => {
  const { rejectWithValue, signal, getState } = thunkAPI;
  const { auth } = getState() as RootState;
  try {
    // get saved wishlist ids
    const userWishlist = await axios.get<{productId:number}[]>(`/wishlist?userId=${auth.user?.id}`);
    if (!userWishlist.data.length) {
      return {data: [], dataType: "productsFullInfo"};
    }

    if (dataType === "productIds") {
      // get productsIds only that match this ids
      const concatenatedProductsId = userWishlist.data.map(el => el.productId);
      return {data: concatenatedProductsId, dataType: "productIds"};
    } else {
      const concatenatedProductsId = userWishlist.data.map(el => `id=${el.productId}`).join("&");
      // get products Full Info that match this ids
      const response = await axios.get<TResponse>(`/products?${concatenatedProductsId}`, {
        signal
      });
      return {data: response.data, dataType: "productsFullInfo"};
    }
  } catch (error) {
    return rejectWithValue(axiosErrorHandler(error));
  }
})

export default actGetWishlist;
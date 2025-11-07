import { createSlice } from "@reduxjs/toolkit";
import actLikeToggle from "@store/wishlist/actions/actLikeToggle";
import actGetWishlist from "@store/wishlist/actions/actGetWishlist";
import { type TProduct, type TError, type TLoading, isString } from "@types";
import { authLogout } from "@store/auth/authSlice";

interface IWishlist {
  productsId: number[];
  productsFullInfo: TProduct[];
  error: TError;
  loading: TLoading;
}

const initialState: IWishlist = {
  productsId: [],
  productsFullInfo: [],
  error: null,
  loading: "idle"
}

const wishlistSlice = createSlice({
  initialState,
  name: "wishlist",
  reducers: {
    cleanUpWishlistProductsFullInfo: (state) => {
      state.productsFullInfo = [];
    }
  },
  extraReducers: (builder) => {
      // Toggle wishlist product ids
      builder.addCase(actLikeToggle.pending, (state) => {
        state.error = null
      });
      builder.addCase(actLikeToggle.fulfilled, (state, action) => {
        if (action.payload?.type === "add") {
          state.productsId.push(action.payload.id);
        } else {
          state.productsId = state.productsId.filter((el) => el !== action.payload?.id);
          state.productsFullInfo = state.productsFullInfo.filter(el => el.id !== action.payload?.id)
        }
        
      });
      builder.addCase(actLikeToggle.rejected, (state, action) => {
        if (action.payload && typeof action.payload === "string") {
          state.error = action.payload;
        }
      })
      
      // get wishlist items
      builder.addCase(actGetWishlist.pending, (state) => {
        state.error = null
        state.loading = "pending";
      });
      builder.addCase(actGetWishlist.fulfilled, (state, action) => {
        state.loading = "fulfilled";
        if (action.payload?.dataType === "productsFullInfo") {
          state.productsFullInfo = action.payload.data as TProduct[];
        } else {
          state.productsId = action.payload?.data as number[];
        }
      });
      builder.addCase(actGetWishlist.rejected, (state, action) => {
        if (isString(action.payload)) {
          state.error = action.payload;
          state.loading = "rejected";
        }
      })
      
      // When user logout -- reset
      builder.addCase(authLogout, (state) => {
        state.productsId = [];
        state.productsFullInfo = [];
      })
  },
})

export { actLikeToggle, actGetWishlist };
export const { cleanUpWishlistProductsFullInfo } = wishlistSlice.actions;
export default wishlistSlice.reducer;
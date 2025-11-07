import { isString, type TCategory, type TError, type TLoading } from "@types";
import { createSlice } from "@reduxjs/toolkit";
import actGetCategories from "@store/categories/actions/actGetCategories";

interface ICategoriesState {
  records: TCategory[];
  loading: TLoading;
  error: TError;
}

const initialState: ICategoriesState = {
  records: [],
  loading: "idle",
  error: null
}

const categoriesSlice = createSlice({
  name: "Categories",
  initialState,
  reducers: {
    cleanUpCategoriesRecords: (state) => {
      state.records = [];
    }
  },
  extraReducers: (builder) => {
    builder.addCase(actGetCategories.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    builder.addCase(actGetCategories.fulfilled, (state, action) => {
      state.loading = "fulfilled";
      state.records = action.payload;
    })
    builder.addCase(actGetCategories.rejected, (state, action) => {
      state.loading = "rejected";
      if(isString(action.payload)) {
        state.error = action.payload;
      }
    })
  }
})

export { actGetCategories };
export const { cleanUpCategoriesRecords } = categoriesSlice.actions;
export default categoriesSlice.reducer;
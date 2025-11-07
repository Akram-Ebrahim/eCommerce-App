import { createSlice } from "@reduxjs/toolkit";
import { isString, type TError, type TLoading } from "@types";
import actAuthRegister from "./actions/actAuthRegister";
import actAuthLogin from "./actions/actAuthLogin";

interface IAuthSlice {
  user: {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
  } | null;
  accessToken: string | null;
  loading: TLoading;
  error: TError;
}

const initialState: IAuthSlice = {
  user: null,
  accessToken: null,
  loading: "idle",
  error: null
}

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    resetUI: (state) => {
      state.loading = "idle";
      state.error = null;
    },
    authLogout: (state) => {
      state.accessToken = null;
      state.user = null;
    }
  },
  extraReducers: (builder) => {
    // register
    builder.addCase(actAuthRegister.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    builder.addCase(actAuthRegister.fulfilled, (state) => {
      state.loading = "fulfilled"
    })
    builder.addCase(actAuthRegister.rejected, (state, action) => {
      state.loading = "rejected";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    })

    // login
    builder.addCase(actAuthLogin.pending, (state) => {
      state.loading = "pending";
      state.error = null;
    })
    builder.addCase(actAuthLogin.fulfilled, (state, action) => {
      state.loading = "fulfilled";
      state.accessToken = action.payload.accessToken;
      state.user = action.payload.user;
    })
    builder.addCase(actAuthLogin.rejected, (state, action) => {
      state.loading = "rejected";
      if (isString(action.payload)) {
        state.error = action.payload;
      }
    })
  }
})

export {actAuthRegister, actAuthLogin};
export const { resetUI, authLogout } = authSlice.actions;
export default authSlice.reducer;
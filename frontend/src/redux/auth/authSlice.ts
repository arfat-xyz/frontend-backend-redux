import type { Role } from "@/constant";
import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

// Define a type for the slice state
type IUserState = {
  userInfo: {
    id: string;
    name: string;
    email: string;
    role: Role;
  } | null;
};

// Define the initial state using that type
const initialState: IUserState = {
  userInfo: JSON.parse(localStorage.getItem("userInfo") || "null"),
};
const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<any>) => {
      state.userInfo = action.payload;
      localStorage.setItem("userInfo", JSON.stringify(action.payload));
    },
    logout: (state) => {
      state.userInfo = null;
      localStorage.removeItem("userInfo");
    },
  },
});
export const { setCredentials, logout } = authSlice.actions;

export default authSlice.reducer;

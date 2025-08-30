import type { TResponse } from "@/types";
import apiSlice from "../api/apiSlice";
import type { IUser } from "@/types/user";

export const userApiSlice = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<
      TResponse<{ user: IUser }>,
      Pick<IUser, "email" | "password">
    >({
      query: (data) => ({
        url: `/auth/login`,
        method: "POST",
        body: data,
      }),
    }),
    register: builder.mutation<
      TResponse<{ user: IUser }>,
      Pick<IUser, "email" | "password">
    >({
      query: (data) => ({
        url: `/auth/register`,
        method: "POST",
        body: data,
      }),
    }),
    logout: builder.mutation<TResponse<null>, void>({
      query: () => ({
        url: `/auth/logout`,
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useLogoutMutation } =
  userApiSlice;

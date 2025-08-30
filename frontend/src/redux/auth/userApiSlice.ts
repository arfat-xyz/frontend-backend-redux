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
    forgetPassword: builder.mutation<TResponse<null>, Pick<IUser, "email">>({
      query: (data) => ({
        url: `/auth/forgot-password`,
        method: "POST",

        body: data,
      }),
    }),
    resetPassword: builder.mutation<
      TResponse<null>,
      {
        newPassword: string;
        id: string;
        token: string;
      }
    >({
      query: (data) => ({
        url: `/auth/reset-password`,
        method: "POST",
        headers: {
          authorization: data.token,
        },
        body: data,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useForgetPasswordMutation,
  useResetPasswordMutation,
} = userApiSlice;

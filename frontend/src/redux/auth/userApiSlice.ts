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
  }),
});

export const { useLoginMutation } = userApiSlice;

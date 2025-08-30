import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({ baseUrl: `http://localhost:4000/api/v1` }),
  tagTypes: ["User"],
  endpoints: () => ({}),
});
// export const {
//   useGetProductsQuery,
//   useGetSingleProductQuery,
//   usePostCommentMutation,
//   useGetCommentsQuery,
// } = api;
export default apiSlice;

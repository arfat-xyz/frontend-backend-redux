import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counter/counterSlice";
import { logger } from "./middlewares/logger";
import api from "./api/apiSlice";

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    [api.reducerPath]: api.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat([api.middleware, logger]),
  devTools: true,
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

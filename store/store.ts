import { configureStore } from "@reduxjs/toolkit";
import tokensReducer from "../features/tokens/tokensSlice";

export const store = configureStore({
  reducer: {
    tokens: tokensReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

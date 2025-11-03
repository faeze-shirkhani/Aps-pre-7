import { configureStore } from "@reduxjs/toolkit";
import productReducer from "./slice/productSlice";

export const store = configureStore({
  reducer: {
    product: productReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});

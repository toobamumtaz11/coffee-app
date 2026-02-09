import { configureStore } from "@reduxjs/toolkit";
 import FavouriteSlice from "./slices/favouriteSlice";
 import cartSlice from "./slices/cartSlice";
export const store = configureStore({
reducer: {
        favouriteSlice: FavouriteSlice,
        CartSlice: cartSlice
    }
 })
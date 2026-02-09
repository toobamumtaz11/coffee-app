import { createSlice } from "@reduxjs/toolkit";

const FavouriteSlice = createSlice({

    name: 'favourite',
    initialState: {
        favourites: [],
    },
    reducers: {
        addToFavourite: (state, action) => {
            state.favourites.find((item) => item.id === action.payload.id) ? null : state.favourites.push(action.payload)
        },
        removeFromFavourite: (state, action) => {
            const removeItem = state.favourites.filter((item) => item.id !== action.payload.id);
            state.favourites = removeItem;
        }
    }
})

export const { addToFavourite, removeFromFavourite } = FavouriteSlice.actions;

export default FavouriteSlice.reducer;
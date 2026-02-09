import { createSlice } from "@reduxjs/toolkit";

const CartSlice = createSlice({
    name: 'cart',
    initialState: {
        cartItems: [],
    },
    reducers: {
        addToCart: (state, action) => {
            const itemPresent = state.cartItems.find(
                (item) => item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
            );
            if (itemPresent) {
                itemPresent.quantity++;
            } else {
                state.cartItems.push({ ...action.payload, quantity: 1 });
            }
        },
        removeFromCart: (state, action) => {
            const removeItem = state.cartItems.filter((item) => item.id !== action.payload.id);
            state.cartItems = removeItem;
        },
        incrementQuantity: (state, action) => {
            const itemPresent = state.cartItems.find(
                (item) => item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
            );
            if (itemPresent) {
                itemPresent.quantity++;
            }
        },
        decrementQuantity: (state, action) => {
            const itemPresent = state.cartItems.find(
                (item) => item.id === action.payload.id && item.selectedSize === action.payload.selectedSize
            );
            if (itemPresent) {
                if (itemPresent.quantity === 1) {
                    const removeItem = state.cartItems.filter(
                        (item) => !(item.id === action.payload.id && item.selectedSize === action.payload.selectedSize)
                    );
                    state.cartItems = removeItem;
                } else {
                    itemPresent.quantity--;
                }
            }
        }
    }
});

export const { addToCart, removeFromCart, incrementQuantity, decrementQuantity } = CartSlice.actions;

export default CartSlice.reducer;
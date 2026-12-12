import { configureStore } from "@reduxjs/toolkit";
import authReducer from '../features/auth/authSlice';
import productsReducer from '../features/auth/products/productsSlice'
import cartReducer from '../features/auth/cart/cartSlice'



export const store = configureStore({
    reducer: {
        auth: authReducer,
        products: productsReducer,
        cart: cartReducer,
    },
});

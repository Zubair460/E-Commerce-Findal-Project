import { configureStore } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";

import authReducer from "../features/auth/authSlice";
import productsReducer from "../features/auth/products/productsSlice";
import cartReducer from "../features/auth/cart/cartSlice";
import orderReducer from "../features/orders/ordersSlice";

const storage = {
  getItem: (key) => Promise.resolve(window.localStorage.getItem(key)),
  setItem: (key, value) => Promise.resolve(window.localStorage.setItem(key, value)),
  removeItem: (key) => Promise.resolve(window.localStorage.removeItem(key)),
};

const persistedAuthReducer = persistReducer({ key: "auth", storage }, authReducer);
const persistedCartReducer = persistReducer({ key: "cart", storage }, cartReducer);
const persistedOrderReducer = persistReducer({ key: "orders", storage }, orderReducer);

export const store = configureStore({
  reducer: {
    auth: persistedAuthReducer,
    products: productsReducer,
    cart: persistedCartReducer,
    orders: persistedOrderReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export const persistor = persistStore(store);


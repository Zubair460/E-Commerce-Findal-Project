import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    // Add Product to Cart
    addToCart: (state, action) => {
      const item = action.payload;
      const price = item.priceCents / 100;

      const existingItem = state.cartItems.find((i) => i.id === item.id);

      state.totalQuantity += 1;
      state.totalAmount += price;

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += price;
      } else {
        state.cartItems.push({
          id: item.id,
          name: item.name,
          price: price,
          image: item.image,
          quantity: 1,
          totalPrice: price,
        });
      }
    },

    // Remove Product from Cart
    removeFromCart: (state, action) => {
      const id = action.payload;
      const existingItem = state.cartItems.find((i) => i.id === id);

      if (existingItem) {
        state.totalQuantity -= existingItem.quantity;
        state.totalAmount = Math.max(0, state.totalAmount - existingItem.totalPrice);
        state.cartItems = state.cartItems.filter((i) => i.id !== id);
      }
    },

    // Increase Quantity
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);

      if (item) {
        item.quantity += 1;
        item.totalPrice += item.price;

        state.totalQuantity += 1;
        state.totalAmount += item.price;
      }
    },

    // Decrease Quantity
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);

      if (item && item.quantity > 1) {
        item.quantity -= 1;
        item.totalPrice -= item.price;

        state.totalQuantity -= 1;
        state.totalAmount = Math.max(0, state.totalAmount - item.price);
      }
    },

    // Clear Cart
    clearCart: (state) => {
      state.cartItems = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  cartItems: [],
  totalQuantity: 0,
  totalAmount: 0,
};

// Helper to safely extract price in dollars whether product uses `price` or `priceCents`
const getUnitPrice = (item) => {
  if (typeof item.price === 'number' && !isNaN(item.price)) {
    return item.price;
  }
  if (typeof item.priceCents === 'number' && !isNaN(item.priceCents)) {
    return item.priceCents / 100;
  }
  return Number(item.price) || Number(item.priceCents) / 100 || 0;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,

  reducers: {
    // Add Product to Cart
    addToCart: (state, action) => {
      const item = action.payload;
      const price = getUnitPrice(item);

      const existingItem = state.cartItems.find((i) => i.id === item.id);

      state.totalQuantity += 1;
      state.totalAmount = Number((state.totalAmount + price).toFixed(2));

      if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice = Number(
          (existingItem.totalPrice + price).toFixed(2)
        );
      } else {
        state.cartItems.push({
          id: item.id,
          name: item.name || item.title || 'Product',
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
        state.totalQuantity = Math.max(
          0,
          state.totalQuantity - existingItem.quantity
        );
        state.totalAmount = Math.max(
          0,
          Number((state.totalAmount - (existingItem.totalPrice || 0)).toFixed(2))
        );
        state.cartItems = state.cartItems.filter((i) => i.id !== id);
      }
    },

    // Increase Quantity
    increaseQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);

      if (item) {
        const unitPrice = getUnitPrice(item);
        item.price = unitPrice;
        item.quantity += 1;
        item.totalPrice = Number((item.quantity * unitPrice).toFixed(2));

        state.totalQuantity += 1;
        state.totalAmount = Number((state.totalAmount + unitPrice).toFixed(2));
      }
    },

    // Decrease Quantity
    decreaseQuantity: (state, action) => {
      const item = state.cartItems.find((i) => i.id === action.payload);

      if (item && item.quantity > 1) {
        const unitPrice = getUnitPrice(item);
        item.price = unitPrice;
        item.quantity -= 1;
        item.totalPrice = Number((item.quantity * unitPrice).toFixed(2));

        state.totalQuantity -= 1;
        state.totalAmount = Math.max(
          0,
          Number((state.totalAmount - unitPrice).toFixed(2))
        );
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


import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,

  reducers: {
    createOrder: (state, action) => {
      state.orders.push(action.payload);
    },

    // Update order status
    updateOrderStatus: (state, action) => {
      const { orderNumber, status } = action.payload;

      const order = state.orders.find(
        (order) => order.orderNumber === orderNumber
      );

      if (order) {
        order.status = status;
      }
    },

    // Delete an order
    deleteOrder: (state, action) => {
      state.orders = state.orders.filter(
        (order) => order.orderNumber !== action.payload
      );
    },

    // Clear all orders
    clearOrders: (state) => {
      state.orders = [];
    },
  },
});

export const {
  createOrder,
  updateOrderStatus,
  deleteOrder,
  clearOrders,
} = ordersSlice.actions;

export default ordersSlice.reducer;

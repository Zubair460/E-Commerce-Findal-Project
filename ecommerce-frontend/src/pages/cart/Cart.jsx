
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from '../../features/auth/cart/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();

  const {
    cartItems = [],
    totalQuantity = 0,
    totalAmount = 0,
  } = useSelector((state) => state.cart || {});

  const safeTotalAmount = Number(totalAmount) || 0;
  const shipping = safeTotalAmount > 0 ? 5.0 : 0;
  const grandTotal = safeTotalAmount + shipping;

  // Increase Quantity
  const handleIncrease = (item) => {
    dispatch(increaseQuantity(item.id));

    toast.info(`${item.name} quantity increased!`, {
      position: 'top-right',
      autoClose: 2000,
      theme: 'colored',
    });
  };

  // Decrease Quantity
  const handleDecrease = (item) => {
    if (item.quantity <= 1) return;

    dispatch(decreaseQuantity(item.id));

    toast.info(`${item.name} quantity decreased!`, {
      position: 'top-right',
      autoClose: 2000,
      theme: 'colored',
    });
  };

  // Remove Product
  const handleRemove = (item) => {
    dispatch(removeFromCart(item.id));

    toast.warning(`${item.name} removed from cart!`, {
      position: 'top-right',
      autoClose: 2500,
      theme: 'colored',
    });
  };

  // Clear Entire Cart
  const handleClearCart = () => {
    if (cartItems.length === 0) return;

    dispatch(clearCart());

    toast.success('Your shopping cart has been cleared!', {
      position: 'top-right',
      autoClose: 2500,
      theme: 'colored',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-200 pb-6 mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <p className="text-sm text-gray-500 mt-1">
            Review your items and adjust quantities before checkout
          </p>
        </div>

        {cartItems.length > 0 && (
          <div className="flex items-center gap-4 mt-3 sm:mt-0">

            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-sm font-medium bg-indigo-50 text-indigo-700">
              {totalQuantity} {totalQuantity === 1 ? 'Item' : 'Items'}
            </span>

            <button
              onClick={handleClearCart}
              className="text-sm font-medium text-red-600 hover:text-red-700 hover:underline cursor-pointer"
            >
              Clear Cart
            </button>

          </div>
        )}

      </div>

      {cartItems.length > 0 ? (

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-8 space-y-4">

            {cartItems.map((item) => {

              const unitPrice =
                Number(item.price ?? item.priceCents / 100) || 0;

              const itemSubtotal =
                Number(item.totalPrice ?? unitPrice * (item.quantity || 1)) || 0;

              return (

                <div
                  key={item.id}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition"
                >

                  {/* Product Image & Info */}
                  <div className="flex items-center gap-5 flex-1">

                    <div className="w-24 h-24 bg-gray-50 rounded-xl p-2 flex items-center justify-center flex-shrink-0 border border-gray-100">

                      <img
                        src={item.image}
                        alt={item.name}
                        className="max-h-full max-w-full object-contain"
                      />

                    </div>

                    <div>

                      <h2 className="text-lg font-semibold text-gray-900 line-clamp-1">
                        {item.name}
                      </h2>

                      <p className="text-sm text-gray-500 mt-1">
                        Unit Price:{' '}
                        <span className="font-medium text-gray-800">
                          ${unitPrice.toFixed(2)}
                        </span>
                      </p>

                      <button
                        onClick={() => handleRemove(item)}
                        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-500 hover:text-red-700 transition cursor-pointer"
                      >

                        <svg
                          className="w-4 h-4"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>

                        Remove

                      </button>

                    </div>

                  </div>

                  {/* Quantity Controls & Item Total */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6 pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">

                    {/* Quantity Stepper */}
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden bg-gray-50">

                      <button
                        onClick={() => handleDecrease(item)}
                        disabled={item.quantity <= 1}
                        aria-label="Decrease quantity"
                        className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 disabled:opacity-40 disabled:hover:bg-gray-50 font-bold text-lg transition cursor-pointer disabled:cursor-not-allowed"
                      >
                        &minus;
                      </button>

                      <span className="w-10 text-center text-sm font-semibold text-gray-900 bg-white py-2">
                        {item.quantity}
                      </span>

                      <button
                        onClick={() => handleIncrease(item)}
                        aria-label="Increase quantity"
                        className="w-9 h-9 flex items-center justify-center text-gray-600 hover:bg-gray-200 hover:text-gray-900 font-bold text-lg transition cursor-pointer"
                      >
                        +
                      </button>

                    </div>

                    {/* Item Subtotal */}
                    <div className="text-right min-w-[85px]">

                      <p className="text-lg font-bold text-gray-900">
                        ${itemSubtotal.toFixed(2)}
                      </p>

                    </div>

                  </div>

                </div>

              );

            })}

          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-4 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm sticky top-24">

            <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4">
              Order Summary
            </h2>

            <div className="space-y-3 py-4 text-sm">

              <div className="flex justify-between text-gray-600">

                <span>Subtotal ({totalQuantity} items)</span>

                <span className="font-medium text-gray-900">
                  ${safeTotalAmount.toFixed(2)}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>Estimated Shipping</span>

                <span className="font-medium text-gray-900">
                  ${shipping.toFixed(2)}
                </span>

              </div>

              <div className="flex justify-between text-gray-600">

                <span>Tax</span>

                <span className="text-green-600 font-medium">
                  Calculated at checkout
                </span>

              </div>

            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between items-center">

              <span className="text-base font-bold text-gray-900">
                Grand Total
              </span>

              <span className="text-2xl font-bold text-indigo-600">
                ${grandTotal.toFixed(2)}
              </span>

            </div>

            <Link
              to="/checkout"
              className="mt-6 block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-sm transition"
            >
              Proceed to Checkout
            </Link>

            <Link
              to="/"
              className="mt-3 block w-full text-center text-sm font-medium text-gray-600 hover:text-indigo-600 py-2 transition"
            >
              &larr; Continue Shopping
            </Link>

          </div>

        </div>

      ) : (

        /* Empty Cart State */
        <div className="text-center py-20 px-6 bg-white border border-gray-200 rounded-2xl shadow-sm max-w-xl mx-auto">

          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">

            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
              />
            </svg>

          </div>

          <h2 className="text-2xl font-bold text-gray-900">
            Your Cart is Empty
          </h2>

          <p className="text-gray-500 mt-2">
            Looks like you haven&apos;t added any products to your cart yet.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Start Shopping
          </Link>

        </div>

      )}

    </div>
  );
}

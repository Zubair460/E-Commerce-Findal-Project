
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { clearCart } from "../../features/auth/cart/cartSlice";
import { createOrder } from "../../features/orders/ordersSlice";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux State
  const { cartItems = [], totalAmount = 0 } = useSelector(
    (state) => state.cart || {}
  );

  const currentUser = useSelector(
    (state) => state.auth?.currentUser
  );

  // Shipping Options
  const shippingOptions = [
    {
      id: "standard",
      name: "Standard Delivery",
      days: "5–7 business days",
      price: 5,
      description: "Affordable standard shipping",
    },
    {
      id: "express",
      name: "Express Delivery",
      days: "2–3 business days",
      price: 10,
      description: "Faster delivery for your order",
    },
    {
      id: "urgent",
      name: "Urgent Delivery",
      days: "1 business day",
      price: 20,
      description: "Priority delivery",
    },
  ];

  // States
  const [selectedShipping, setSelectedShipping] =
    useState("standard");

  const [orderReceipt, setOrderReceipt] = useState(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    paymentMethod: "cod",
  });

  // Selected Shipping
  const shippingOption = shippingOptions.find(
    (option) => option.id === selectedShipping
  );

  const shipping = totalAmount > 0
    ? shippingOption.price
    : 0;

  const grandTotal = totalAmount + shipping;

  // Handle Form Changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Shipping Selection
  const handleShippingChange = (e) => {
    const selectedId = e.target.value;

    setSelectedShipping(selectedId);

    const selectedOption = shippingOptions.find(
      (option) => option.id === selectedId
    );

    toast.info(`${selectedOption.name} selected!`, {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  };

  // Place Order
  const handlePlaceOrder = (e) => {
    e.preventDefault();

    // Check Empty Cart
    if (!cartItems.length) {
      toast.error(
        "Your cart is empty. Please add products first!",
        {
          position: "top-right",
          autoClose: 3000,
          theme: "colored",
        }
      );
      return;
    }

    // Generate New Order
    const newOrder = {
      orderNumber: `ORD-${Date.now()}`,
      orderDate: new Date().toLocaleString(),

      userId:
        currentUser?.id ||
        currentUser?.email ||
        "guest",

      customer: { ...formData },

      items: cartItems.map((item) => ({ ...item })),

      subtotal: totalAmount,
      shippingMethod: shippingOption.name,
      deliveryTime: shippingOption.days,
      shippingCharges: shipping,
      grandTotal: grandTotal,

      paymentMethod: formData.paymentMethod,
      status: "Pending",
    };

    try {
      // Save Order in Redux
      dispatch(createOrder(newOrder));

      // Generate Receipt
      setOrderReceipt(newOrder);

      // Clear Cart
      dispatch(clearCart());

      // Success Notification
      toast.success(
        "Your order has been placed successfully!",
        {
          position: "top-right",
          autoClose: 4000,
          theme: "colored",
        }
      );

    } catch (error) {
      console.error("Order placement error:", error);

      toast.error(
        "Something went wrong while placing your order.",
        {
          position: "top-right",
          autoClose: 4000,
          theme: "colored",
        }
      );
    }
  };

  // ==================================
  // RECEIPT / INVOICE SECTION
  // ==================================

  if (orderReceipt) {
    return (
      <div className="min-h-screen bg-gray-100 py-10 px-4">

        <style>
          {`
            @page {
              size: A4;
              margin: 15mm;
            }

            @media print {
              body * {
                visibility: hidden;
              }

              .print-receipt,
              .print-receipt * {
                visibility: visible;
              }

              .print-receipt {
                position: absolute;
                left: 0;
                top: 0;
                width: 100%;
                margin: 0;
                padding: 0;
                box-shadow: none !important;
                border: none !important;
              }

              .no-print {
                display: none !important;
              }
            }
          `}
        </style>

        {/* Action Buttons */}

        <div className="max-w-4xl mx-auto flex justify-between items-center mb-6 no-print">

          <h2 className="text-2xl font-bold text-gray-800">
            Order Receipt
          </h2>

          <button
            onClick={() => window.print()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer"
          >
            🖨 Print Receipt
          </button>

        </div>

        {/* Receipt */}

        <div className="print-receipt max-w-4xl mx-auto bg-white shadow-lg rounded-xl p-8 sm:p-12 border border-gray-200">

          {/* ZESTORA HEADER */}

          <div className="flex justify-between items-start border-b-2 border-indigo-600 pb-6">

            <div>
              <h1 className="text-4xl font-extrabold text-indigo-700 tracking-wide">
                ZESTORA
              </h1>

              <p className="text-sm font-medium text-gray-600 mt-2">
                Style. Quality. Lifestyle.
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Your Trusted Online Shopping Destination
              </p>

              <p className="text-sm text-gray-500">
                Email: support@zestora.com
              </p>
            </div>

            <div className="text-right">

              <h2 className="text-3xl font-bold text-gray-800">
                INVOICE
              </h2>

              <p className="text-sm text-gray-500 mt-2">
                Order #: {orderReceipt.orderNumber}
              </p>

              <p className="text-sm text-gray-500">
                Date: {orderReceipt.orderDate}
              </p>

              <span className="inline-block mt-2 bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-bold">
                {orderReceipt.status}
              </span>

            </div>

          </div>

          {/* Customer Details */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 py-7 border-b">

            <div>
              <h3 className="font-bold text-gray-800 mb-3">
                BILL TO
              </h3>

              <p className="text-sm text-gray-600">
                {orderReceipt.customer.fullName}
              </p>

              <p className="text-sm text-gray-600">
                {orderReceipt.customer.email}
              </p>

              <p className="text-sm text-gray-600">
                {orderReceipt.customer.phone}
              </p>
            </div>

            <div>
              <h3 className="font-bold text-gray-800 mb-3">
                SHIP TO
              </h3>

              <p className="text-sm text-gray-600">
                {orderReceipt.customer.address}
              </p>

              <p className="text-sm text-gray-600">
                {orderReceipt.customer.city}
              </p>
            </div>

          </div>

          {/* Product Details */}

          <div className="py-7">

            <h3 className="font-bold text-gray-800 mb-4">
              ORDER DETAILS
            </h3>

            <div className="overflow-x-auto">

              <table className="w-full text-sm text-left">

                <thead className="bg-indigo-50 text-gray-700">
                  <tr>
                    <th className="p-3">Product</th>
                    <th className="p-3 text-center">Qty</th>
                    <th className="p-3 text-right">Amount</th>
                  </tr>
                </thead>

                <tbody>

                  {orderReceipt.items.map((item) => (
                    <tr
                      key={item.id}
                      className="border-b border-gray-200"
                    >

                      <td className="p-3 font-medium text-gray-800">
                        {item.name}
                      </td>

                      <td className="p-3 text-center">
                        {item.quantity}
                      </td>

                      <td className="p-3 text-right">
                        ${Number(
                          item.totalPrice ??
                          item.price * item.quantity
                        ).toFixed(2)}
                      </td>

                    </tr>
                  ))}

                </tbody>

              </table>

            </div>

          </div>

          {/* Delivery Information */}

          <div className="border-t border-gray-200 py-6">

            <h3 className="font-bold text-gray-800 mb-3">
              DELIVERY INFORMATION
            </h3>

            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">
                Delivery Method
              </span>

              <span className="font-semibold">
                {orderReceipt.shippingMethod}
              </span>
            </div>

            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">
                Estimated Delivery
              </span>

              <span className="font-semibold">
                {orderReceipt.deliveryTime}
              </span>
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-gray-600">
                Payment Method
              </span>

              <span className="font-semibold">
                {orderReceipt.paymentMethod === "cod"
                  ? "Cash on Delivery"
                  : "Credit / Debit Card"}
              </span>
            </div>

          </div>

          {/* Payment Summary */}

          <div className="border-t-2 border-gray-300 pt-5">

            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">
                Subtotal
              </span>

              <span>
                ${Number(orderReceipt.subtotal).toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-sm mb-3">
              <span className="text-gray-600">
                Shipping Charges
              </span>

              <span>
                ${Number(orderReceipt.shippingCharges).toFixed(2)}
              </span>
            </div>

            <div className="flex justify-between text-xl font-bold text-indigo-700 border-t pt-4">
              <span>GRAND TOTAL</span>

              <span>
                ${Number(orderReceipt.grandTotal).toFixed(2)}
              </span>
            </div>

          </div>

          {/* ZESTORA FOOTER */}

          <div className="text-center border-t mt-10 pt-6">

            <h3 className="text-xl font-extrabold text-indigo-700 tracking-wide">
              THANK YOU FOR CHOOSING ZESTORA!
            </h3>

            <p className="text-sm text-gray-500 mt-2">
              We appreciate your trust and support.
            </p>

            <p className="text-xs text-gray-400 mt-5">
              Zestora — Style. Quality. Lifestyle.
            </p>

            <p className="text-xs text-gray-400 mt-2">
              This is a computer-generated receipt.
            </p>

          </div>

        </div>

        {/* Continue Shopping */}

        <div className="max-w-4xl mx-auto mt-6 text-center no-print">

          <button
            onClick={() => navigate("/products")}
            className="bg-gray-800 hover:bg-gray-900 text-white px-8 py-3 rounded-lg font-semibold cursor-pointer"
          >
            Continue Shopping
          </button>

        </div>

      </div>
    );
  }

  // ==================================
  // EMPTY CART SECTION
  // ==================================

  if (!cartItems || cartItems.length === 0) {
    return (
      <div className="max-w-xl mx-auto text-center py-20 px-6">

        <h2 className="text-2xl font-bold text-gray-900">
          No items to checkout
        </h2>

        <p className="text-gray-500 mt-2">
          Add products to your cart first.
        </p>

        <button
          onClick={() => navigate("/products")}
          className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl cursor-pointer"
        >
          Browse Products
        </button>

      </div>
    );
  }

  // ==================================
  // CHECKOUT FORM SECTION
  // ==================================

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Checkout
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Shipping & Payment Form */}

        <form
          onSubmit={handlePlaceOrder}
          className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm space-y-5"
        >

          <h2 className="text-xl font-bold text-gray-900 border-b pb-3">
            Shipping Details
          </h2>

          {/* Full Name */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Full Name
            </label>

            <input
              type="text"
              name="fullName"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Enter your full name"
              className="w-full border border-gray-300 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Email and Phone */}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="03XX-XXXXXXX"
                className="w-full border border-gray-300 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

          </div>

          {/* Address */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Delivery Address
            </label>

            <input
              type="text"
              name="address"
              required
              value={formData.address}
              onChange={handleChange}
              placeholder="House #, Street, Area"
              className="w-full border border-gray-300 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* City */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              City
            </label>

            <input
              type="text"
              name="city"
              required
              value={formData.city}
              onChange={handleChange}
              placeholder="e.g. Karachi"
              className="w-full border border-gray-300 rounded-lg px-3.5 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Delivery Options */}

          <div className="border-t pt-5">

            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Choose Delivery Method
            </h2>

            <div className="space-y-3">

              {shippingOptions.map((option) => (

                <label
                  key={option.id}
                  className={`flex items-center justify-between gap-4 border rounded-xl p-4 cursor-pointer transition
                    ${
                      selectedShipping === option.id
                        ? "border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600"
                        : "border-gray-200 hover:border-indigo-400"
                    }`}
                >

                  <div className="flex items-start gap-3">

                    <input
                      type="radio"
                      name="shipping"
                      value={option.id}
                      checked={selectedShipping === option.id}
                      onChange={handleShippingChange}
                      className="mt-1 accent-indigo-600"
                    />

                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {option.name}
                      </h3>

                      <p className="text-sm text-indigo-600 font-medium">
                        {option.days}
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {option.description}
                      </p>
                    </div>

                  </div>

                  <span className="font-bold text-gray-900 whitespace-nowrap">
                    ${option.price.toFixed(2)}
                  </span>

                </label>

              ))}

            </div>
          </div>

          {/* Payment Method */}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Payment Method
            </label>

            <select
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3.5 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >

              <option value="cod">
                Cash on Delivery (COD)
              </option>

              <option value="card">
                Credit / Debit Card
              </option>

            </select>
          </div>

          {/* Place Order */}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-xl shadow-sm transition cursor-pointer"
          >
            Place Order (${grandTotal.toFixed(2)})
          </button>

        </form>

        {/* Order Summary */}

        <div className="lg:col-span-5 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

          <h2 className="text-xl font-bold text-gray-900 border-b pb-3 mb-4">
            Your Order
          </h2>

          <div className="space-y-3 max-h-64 overflow-y-auto pr-1">

            {cartItems.map((item) => (

              <div
                key={item.id}
                className="flex justify-between text-sm"
              >

                <span className="text-gray-700">
                  {item.name}

                  <span className="text-gray-400">
                    {" "}× {item.quantity}
                  </span>
                </span>

                <span className="font-medium text-gray-900">
                  ${Number(
                    item.totalPrice ??
                    item.price * item.quantity
                  ).toFixed(2)}
                </span>

              </div>

            ))}

          </div>

          {/* Price Summary */}

          <div className="border-t border-gray-200 mt-4 pt-4 space-y-3 text-sm">

            <div className="flex justify-between text-gray-600">
              <span>Subtotal</span>
              <span>${Number(totalAmount).toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Delivery Type</span>
              <span>{shippingOption.name}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Estimated Delivery</span>
              <span>{shippingOption.days}</span>
            </div>

            <div className="flex justify-between text-gray-600">
              <span>Shipping Charges</span>
              <span>${shipping.toFixed(2)}</span>
            </div>

            <div className="flex justify-between text-lg font-bold text-gray-900 pt-3 border-t">
              <span>Grand Total</span>

              <span className="text-indigo-600">
                ${grandTotal.toFixed(2)}
              </span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}

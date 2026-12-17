
import React from "react";
import { useSelector } from "react-redux";
import { Link, useParams } from "react-router-dom";

export default function OrderDetails() {
  const { orderId } = useParams();

  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const order = useSelector(
    (state) =>
      state.orders.orders.find(
        (item) =>
          item.id === orderId &&
          item.userEmail === currentUser?.email
      )
  );

  if (!order) {
    return (
      <div className="bg-white rounded-xl p-8 text-center">
        <h2 className="text-xl font-bold text-gray-800">
          Order Not Found
        </h2>

        <Link
          to="/dashboard/orders"
          className="inline-block mt-5 text-indigo-600"
        >
          Back to My Orders
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">

      <div className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            Order Details
          </h2>

          <p className="text-gray-500 mt-1">
            Order ID: {order.id}
          </p>
        </div>

        <Link
          to="/dashboard/orders"
          className="text-indigo-600 font-semibold"
        >
          ← Back to Orders
        </Link>
      </div>

      <div className="bg-white border rounded-xl p-6 space-y-4">

        <div className="flex justify-between">
          <span className="text-gray-500">Order Date</span>
          <span>{new Date(order.orderDate).toLocaleDateString()}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Order Status</span>
          <span className="font-semibold">{order.status}</span>
        </div>

        <div className="flex justify-between">
          <span className="text-gray-500">Delivery Method</span>
          <span>{order.shippingMethod}</span>
        </div>

      </div>

      <div className="bg-white border rounded-xl p-6">

        <h3 className="font-bold text-lg mb-5">
          Purchased Products
        </h3>

        <div className="space-y-5">
          {order.items.map((item) => (
            <div
              key={item.id}
              className="flex justify-between gap-4 border-b pb-4"
            >
              <div className="flex items-center gap-3">
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                )}

                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500">
                    Quantity: {item.quantity}
                  </p>
                </div>
              </div>

              <p className="font-semibold whitespace-nowrap">
                Rs. {item.totalPrice.toLocaleString()}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>Rs. {order.subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping Fee</span>
            <span>Rs. {order.shippingFee.toLocaleString()}</span>
          </div>

          <div className="flex justify-between font-bold text-lg border-t pt-4 text-indigo-600">
            <span>Grand Total</span>
            <span>Rs. {order.grandTotal.toLocaleString()}</span>
          </div>
        </div>

      </div>

      <div className="bg-white border rounded-xl p-6">
        <h3 className="font-bold text-lg mb-3">
          Delivery Address
        </h3>

        <p className="text-gray-600">
          {order.customer?.fullName}
        </p>

        <p className="text-gray-600">
          {order.customer?.address}
        </p>

        <p className="text-gray-600">
          {order.customer?.city}
        </p>

        <p className="text-gray-600">
          {order.customer?.phone}
        </p>
      </div>

    </div>
  );
}


import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function Overview() {
  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const orders = useSelector(
    (state) => state.orders.orders
  );

  const myOrders = orders.filter(
    (order) => order.userEmail === currentUser?.email
  );

  const totalSpent = myOrders.reduce(
    (total, order) => total + order.grandTotal,
    0
  );

  const pendingOrders = myOrders.filter(
    (order) => order.status === "Processing"
  ).length;

  const stats = [
    {
      title: "Total Orders",
      value: myOrders.length,
      icon: "📦",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Spending",
      value: `Rs. ${totalSpent.toLocaleString()}`,
      icon: "💰",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Pending Orders",
      value: pendingOrders,
      icon: "⏳",
      color: "bg-orange-100 text-orange-600",
    },
  ];

  return (
    <div>

      <h2 className="text-xl font-bold text-gray-800 mb-6">
        Overview
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">

        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-white p-6 rounded-xl border shadow-sm"
          >
            <div className="flex justify-between items-center">

              <div>
                <p className="text-sm text-gray-500">
                  {stat.title}
                </p>

                <h3 className="text-2xl font-bold text-gray-800 mt-2">
                  {stat.value}
                </h3>
              </div>

              <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${stat.color}`}>
                {stat.icon}
              </div>

            </div>
          </div>
        ))}

      </div>

      <div className="bg-white rounded-xl border shadow-sm mt-8 p-6">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold text-gray-800">
            Recent Orders
          </h2>

          <Link
            to="/dashboard/orders"
            className="text-sm text-indigo-600 font-semibold hover:underline"
          >
            View All
          </Link>
        </div>

        {myOrders.length === 0 ? (
          <div className="text-center py-10">
            <p className="text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/products"
              className="inline-block mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead>
                <tr className="bg-gray-50 text-gray-600">
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Amount</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>

              <tbody>
                {myOrders.slice(-5).reverse().map((order) => (
                  <tr key={order.id} className="border-t">
                    <td className="p-3 font-medium">
                      {order.id}
                    </td>

                    <td className="p-3">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </td>

                    <td className="p-3">
                      Rs. {order.grandTotal.toLocaleString()}
                    </td>

                    <td className="p-3">
                      <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

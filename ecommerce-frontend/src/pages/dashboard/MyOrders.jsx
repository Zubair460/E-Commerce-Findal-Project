
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

export default function MyOrders() {
  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const orders = useSelector(
    (state) => state.orders.orders
  );

  const myOrders = orders.filter(
    (order) => order.userEmail === currentUser?.email
  );

  const getStatusStyle = (status) => {
    const styles = {
      Processing: "bg-yellow-100 text-yellow-700",
      Delivered: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700",
      Shipped: "bg-blue-100 text-blue-700",
    };

    return styles[status] || "bg-gray-100 text-gray-700";
  };

  return (
    <div>

      <h2 className="text-xl font-bold text-gray-800 mb-6">
        My Orders
      </h2>

      <div className="bg-white rounded-xl border shadow-sm overflow-hidden">

        {myOrders.length === 0 ? (
          <div className="text-center py-16 px-4">
            <h3 className="text-lg font-semibold text-gray-800">
              No Orders Found
            </h3>

            <p className="text-gray-500 mt-2">
              Your orders will appear here after checkout.
            </p>

            <Link
              to="/products"
              className="inline-block mt-5 bg-indigo-600 text-white px-6 py-3 rounded-lg"
            >
              Shop Now
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">

              <thead className="bg-gray-50 text-gray-600">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Order Date</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {[...myOrders].reverse().map((order) => (
                  <tr key={order.id} className="border-t">

                    <td className="p-4 font-semibold">
                      {order.id}
                    </td>

                    <td className="p-4">
                      {new Date(order.orderDate).toLocaleDateString()}
                    </td>

                    <td className="p-4">
                      {order.items.length}
                    </td>

                    <td className="p-4 font-semibold">
                      Rs. {order.grandTotal.toLocaleString()}
                    </td>

                    <td className="p-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>
                    </td>

                    <td className="p-4">
                      <Link
                        to={`/dashboard/orders/${order.id}`}
                        className="text-indigo-600 font-semibold hover:underline"
                      >
                        View Details
                      </Link>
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

import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

export default function ProfileOverview() {
  const currentUser = useSelector((state) => state.auth?.currentUser);
  const allOrders = useSelector((state) => state.orders?.orders || []);

  // Filter orders belonging to the logged-in user
  const userOrders = allOrders.filter(
    (order) =>
      order.userId === currentUser?.id ||
      order.userId === currentUser?.email ||
      order.customer?.email === currentUser?.email
  );

  // Metrics
  const totalOrders = userOrders.length;
  const totalSpending = userOrders.reduce(
    (sum, order) => sum + (Number(order.grandTotal) || 0),
    0
  );
  const pendingOrders = userOrders.filter(
    (order) =>
      order.status?.toLowerCase() === 'pending' ||
      order.status?.toLowerCase() === 'confirmed'
  ).length;

  // Most recent orders first
  const recentOrders = [...userOrders].reverse().slice(0, 5);

  return (
    <div className="space-y-8">
      {/* User Profile Card */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-indigo-600 text-white flex items-center justify-center text-xl font-bold">
            {currentUser?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">
              {currentUser?.username || 'Customer'}
            </h2>
            <p className="text-sm text-gray-500">{currentUser?.email}</p>
          </div>
        </div>
        <Link
          to="/products"
          className="inline-block text-center bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition"
        >
          Shop More Products
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Orders</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalOrders}</p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Total Spending</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            ${totalSpending.toFixed(2)}
          </p>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <p className="text-sm font-medium text-gray-500">Pending Orders</p>
          <p className="text-3xl font-bold text-amber-600 mt-2">
            {pendingOrders}
          </p>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-gray-900">Recent Orders</h3>
        </div>

        {recentOrders.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-600 border-b">
                <tr>
                  <th className="py-3 px-4">Order #</th>
                  <th className="py-3 px-4">Date</th>
                  <th className="py-3 px-4">Items</th>
                  <th className="py-3 px-4">Total</th>
                  <th className="py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentOrders.map((order) => (
                  <tr key={order.orderNumber} className="hover:bg-gray-50">
                    <td className="py-3 px-4 font-semibold text-indigo-600">
                      {order.orderNumber}
                    </td>
                    <td className="py-3 px-4 text-gray-500">
                      {order.orderDate}
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {order.items?.length || 0} item(s)
                    </td>
                    <td className="py-3 px-4 font-semibold text-gray-900">
                      ${Number(order.grandTotal || 0).toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-700">
                        {order.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-gray-500 py-6 text-center">
            No orders placed yet.
          </p>
        )}
      </div>
    </div>
  );
}


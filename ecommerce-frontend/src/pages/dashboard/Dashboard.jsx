
import React from "react";
import { Outlet, Navigate, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

import Sidebar from "./Sidebar";
import { logout } from "../../features/auth/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  // Protect Dashboard
  if (!currentUser) {
    return <Navigate to="/auth" replace />;
  }

  // Logout Function
  const handleLogout = () => {
    dispatch(logout());
    navigate("/auth", { replace: true });
  };

  return (
    <div className="min-h-screen bg-gray-50 md:flex">

      <Sidebar />

      <main className="flex-1 min-w-0 p-5 sm:p-8">

        {/* Dashboard Header */}

        <header className="flex flex-wrap justify-between items-center gap-4 mb-8">

          <div>
            <h1 className="text-2xl font-bold text-gray-800">
              Customer Dashboard
            </h1>

            <p className="text-sm text-gray-500 mt-1">
              Welcome back, {currentUser.username}!
            </p>
          </div>

          <div className="flex items-center gap-3">

            {/* User Avatar */}

            <div className="w-11 h-11 rounded-full bg-indigo-600 text-white flex items-center justify-center font-bold">
              {currentUser.username?.[0]?.toUpperCase() || "U"}
            </div>

            {/* Logout Button */}

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2.5 rounded-lg font-semibold transition cursor-pointer"
            >
              <span>↪</span>
              Logout
            </button>

          </div>

        </header>

        {/* Dashboard Content */}

        <Outlet />

      </main>
    </div>
  );
}

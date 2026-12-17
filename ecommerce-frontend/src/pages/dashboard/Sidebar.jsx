
import React from "react";
import { useSelector } from "react-redux";

export default function Profile() {
  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  return (
    <div className="bg-white p-6 sm:p-8 rounded-xl border shadow-sm max-w-3xl">

      <h2 className="text-xl font-bold text-gray-800 mb-6">
        My Profile
      </h2>

      <div className="flex items-center gap-4 mb-8">
        <div className="w-20 h-20 rounded-full bg-indigo-600 text-white flex items-center justify-center text-3xl font-bold">
          {currentUser?.username?.[0]?.toUpperCase() || "U"}
        </div>

        <div>
          <h3 className="text-lg font-bold">
            {currentUser?.username}
          </h3>

          <p className="text-sm text-gray-500">
            Customer Account
          </p>
        </div>
      </div>

      <div className="space-y-5">

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Username
          </label>

          <input
            type="text"
            value={currentUser?.username || ""}
            readOnly
            className="w-full border rounded-lg px-4 py-3 bg-gray-50"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-600 mb-2">
            Email Address
          </label>

          <input
            type="email"
            value={currentUser?.email || ""}
            readOnly
            className="w-full border rounded-lg px-4 py-3 bg-gray-50"
          />
        </div>

      </div>

      <p className="text-xs text-gray-400 mt-6">
        Profile editing will be added in the next stage.
      </p>

    </div>
  );
}

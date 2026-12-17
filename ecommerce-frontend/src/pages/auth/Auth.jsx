
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signup } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const currentUser = useSelector(
    (state) => state.auth.currentUser
  );

  const users = useSelector(
    (state) => state.auth.users
  );

  // Redirect user after successful authentication
  useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser, navigate]);

  // Switch between Login and Signup
  const handleSwitchMode = () => {
    setIsLogin(!isLogin);
    setUsername("");
    setEmail("");
    setPassword("");
    setError("");
  };

  // Handle Login and Signup
  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      // Check whether user exists
      const existingUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (existingUser) {
        dispatch(login({ email, password }));

        toast.success(
          `Welcome back, ${existingUser.username || email}!`,
          {
            position: "top-right",
            autoClose: 3000,
          }
        );
      } else {
        setError("Invalid email or password, or account does not exist.");

        toast.error("Invalid email or password!", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } else {
      // Check whether email is already registered
      const emailExists = users.some(
        (u) => u.email === email
      );

      if (emailExists) {
        setError("An account with this email already exists.");

        toast.warning("This email is already registered!", {
          position: "top-right",
          autoClose: 3000,
        });

        return;
      }

      // Register new user
      dispatch(signup({ username, email, password }));

      toast.success("Account created successfully!", {
        position: "top-right",
        autoClose: 3000,
      });

      // Clear form after signup
      setUsername("");
      setEmail("");
      setPassword("");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-md border border-gray-200">

        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {/* Error Message */}
        {error && (
          <p className="mb-4 p-2.5 text-sm text-center text-red-700 bg-red-100 rounded-md">
            {error}
          </p>
        )}

        {/* Authentication Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-md transition cursor-pointer"
          >
            {isLogin ? "Login" : "Sign Up"}
          </button>

        </form>

        {/* Switch Login / Signup */}
        <p className="text-center text-sm text-gray-600 mt-5">
          {isLogin
            ? "Don't have an account?"
            : "Already have an account?"}{" "}

          <button
            type="button"
            onClick={handleSwitchMode}
            className="text-blue-600 hover:underline font-medium cursor-pointer"
          >
            {isLogin ? "Sign Up" : "Login"}
          </button>
        </p>

      </div>
    </div>
  );
}

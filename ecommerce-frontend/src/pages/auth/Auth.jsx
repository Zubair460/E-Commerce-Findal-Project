import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, signup } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
// import { signup, login } from "./AuthSlice"; // Adjust import path if needed

export default function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const currentUser = useSelector((state)=>{
    return state.auth.currentUser
  }) 
  const navigate = useNavigate()

  useEffect(()=>{
    console.log(currentUser)
    if(currentUser){
      navigate('/')
    }
  }, [currentUser])



  const dispatch = useDispatch();
  // Access the registered users list from your Redux store
  const users = useSelector((state) => state.auth.users);

  const handleSwitchMode = () => {
    setIsLogin(!isLogin);
    setUsername("");
    setEmail("");
    setPassword("");
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (isLogin) {
      // Check if user exists before dispatching login
      const existingUser = users.find(
        (u) => u.email === email && u.password === password
      );

      if (existingUser) {
        dispatch(login({ email, password }));
      } else {
        setError("Invalid email or password, or account does not exist.");
      }
    } else {
      // Check if email is already registered
      const emailExists = users.some((u) => u.email === email);
      if (emailExists) {
        setError("An account with this email already exists.");
        return;
      }

      dispatch(signup({ username, email, password }));
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-sm bg-white p-6 rounded-lg shadow-md border border-gray-200">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {isLogin ? "Login" : "Sign Up"}
        </h2>

        {error && (
          <p className="mb-4 p-2.5 text-sm text-center text-red-700 bg-red-100 rounded-md">
            {error}
          </p>
        )}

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

        <p className="text-center text-sm text-gray-600 mt-5">
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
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

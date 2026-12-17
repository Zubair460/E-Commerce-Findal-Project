
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Navbar from "./components/layout/Navbar";
import AuthForm from "./pages/auth/Auth";
import Products from "./pages/Products";
import Cart from "./pages/cart/Cart";
import Checkout from "./pages/cart/Checkout";
import Home from "./pages/Home";
import MainLayout from "./pages/MainLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import MyOrders from "./pages/dashboard/MyOrders";
import OrderDetails from "./pages/dashboard/OrderDetail";
import ProfileOverview from "./pages/dashboard/Profile";

function App() {
  return (
    <>
      {/* React Toastify Notifications */}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={true}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
      />

      <BrowserRouter>
        <Routes>

          {/* Main Website Layout */}
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="navbar" element={<Navbar />} />
            <Route path="auth" element={<AuthForm />} />
            <Route path="products" element={<Products />} />
            <Route path="cart" element={<Cart />} />
            <Route path="checkout" element={<Checkout />} />
          </Route>

          {/* Customer Dashboard Layout */}
          <Route path="/dashboard" element={<Dashboard />}>
            <Route index element={<ProfileOverview />} />
            <Route path="profile" element={<ProfileOverview />} />
            <Route path="orders" element={<MyOrders />} />
            <Route path="orders/:orderId" element={<OrderDetails />} />
          </Route>

        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

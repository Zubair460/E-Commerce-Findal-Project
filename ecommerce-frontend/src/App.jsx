// import AuthForm from "./pages/AuthForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import AuthForm from "./pages/auth/Auth";
import Products from "./pages/Products";
import Cart from "./pages/cart/Cart";
// import { Route } from "lucide-react";

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navbar/>}/>
      <Route path='/auth' element={<AuthForm/>}/>
      <Route path='/products' element={<Products/>}/>
      <Route path='/cart' element={<Cart/>}/>
    </Routes>
    </BrowserRouter>
      {/* <Navbar/> */}
      {/* <AuthForm />; */}

    </>

  )

}

export default App;
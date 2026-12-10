// import AuthForm from "./pages/AuthForm";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/layout/Navbar";
import AuthForm from "./pages/auth/Auth";
// import { Route } from "lucide-react";

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Navbar/>}/>
      <Route path='/auth' element={<AuthForm/>}/>
    </Routes>
    </BrowserRouter>
      {/* <Navbar/> */}
      {/* <AuthForm />; */}

    </>

  )

}

export default App;
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Header from "./components/Header.jsx";
import React from "react";
import Home from "./pages/Home.jsx";
import Products from "./pages/Products_page.jsx";
import NotFound from "./pages/NotFound.jsx";
import Teams from "./pages/Teams.jsx";
import Footer from "./components/Footer.jsx";
import { MdArrowOutward } from "react-icons/md";
import Partner from "./components/Partner.jsx";
import All_Products from "./pages/All_Products.jsx";
import Loginpage from "./pages/Signup.jsx";
import Signup from "./pages/Signup.jsx";
import Signin from "./pages/Signin.jsx";
import Profile from "./pages/Profile.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";
import { PrivateRoute } from "./context/PrivateRoute.jsx";

const App = () => {
  return (
    <div>
      <Router>
        <AuthProvider>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="*" element={<NotFound />} />
            <Route path="/all_products" element={<All_Products />} />
            <Route path="/footer" element={<Footer />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Signin />} />
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />
          </Routes>
        </AuthProvider>
      </Router>
    </div>
  );
};

export default App;

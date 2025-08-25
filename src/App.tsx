import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import { axiosInstance } from "./lib/axios";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem("otpJWToken")
      try {
        const res = await axiosInstance.get("/auth/me", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.data.user) {
          setIsLoggedIn(true);
        }
      } catch (error) {}
    };

    checkAuth();
  }, []);
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={isLoggedIn ? <Home /> : <Auth />} />
        <Route path="/auth" element={isLoggedIn ? <Home /> : <Auth />} />
      </Routes>
      <Toaster />
    </BrowserRouter>
  );
};

export default App;

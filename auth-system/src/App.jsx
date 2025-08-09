import { Routes, Route } from "react-router-dom";
import MainPage from "../src/pages/Main.jsx";
import Signup from "../src/pages/SignUp.jsx";
import Login from "../src/pages/Login.jsx";
import Home from "../src/pages/Home.jsx";
import "./index.css";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />   {/* Landing */}
      <Route path="/signup" element={<Signup />} /> {/* Signup */}
      <Route path="/login" element={<Login />} />   {/* Login */}
      <Route path="/home" element={<Home />} />     {/* Protected */}
    </Routes>
  );
}

export default App;

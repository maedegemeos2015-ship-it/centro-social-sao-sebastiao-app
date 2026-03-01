import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Familias from "./pages/Familias";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/familias" element={<Familias />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  );
}

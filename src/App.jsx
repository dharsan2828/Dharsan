import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./jsx/Navbar";
import Home from "./jsx/Home";
import AddStudent from "./jsx/AddStudent";
import Attendance from "./jsx/Attendance";
import Dashboard from "./jsx/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddStudent />} />
        <Route path="/attendance" element={<Attendance />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
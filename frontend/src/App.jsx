import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Profiles from "./pages/Profiles";
import Users from "./pages/Users";
import MyProfile from "./pages/MyProfile";

import Header from "./components/Header";
import ProtectedRoute from "./components/ProtectedRoute";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<Header />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/my-profile" element={<MyProfile />} />

            <Route element={<ProtectedRoute adminOnly />}>
              <Route path="/users" element={<Users />} />
              <Route path="/profiles" element={<Profiles />} />
            </Route>
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
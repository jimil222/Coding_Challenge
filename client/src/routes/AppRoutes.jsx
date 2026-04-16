import { BrowserRouter, Routes, Route } from "react-router-dom"
import Landing from "../pages/Landing"
import Login from "../pages/Login"
import Signup from "../pages/SignUp"
import AdminDashboard from "../pages/AdminDashboard"
import UserDashboard from "../pages/UserDashboard"
import OwnerDashboard from "../pages/OwnerDashboard"
import ProtectedRoute from "../components/ProtectedRoutes"
import UpdatePassword from "../pages/UpdatePassword"

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/register" element={<Signup />} />

        <Route path="/admin" element={
          <ProtectedRoute role="ADMIN">
            <AdminDashboard />
          </ProtectedRoute>
        } />

        <Route path="/update-password" element={
          <ProtectedRoute>
            <UpdatePassword />
          </ProtectedRoute>
        } />

        <Route path="/user" element={
          <ProtectedRoute role="USER">
            <UserDashboard />
          </ProtectedRoute>
        } />

        <Route path="/owner" element={
          <ProtectedRoute role="OWNER">
            <OwnerDashboard />
          </ProtectedRoute>
        } />

      </Routes>
    </BrowserRouter>
  )
}
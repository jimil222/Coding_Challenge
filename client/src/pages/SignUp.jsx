import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import API from "../services/api"
import { toast } from "react-toastify"
import { UserPlus, User, Mail, MapPin, LockKeyhole } from "lucide-react"

export default function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    password: ""
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await API.post("/auth/signup", form)

      toast.success("Signup successful! Please login.")
      navigate("/login")

    } catch (err) {
      toast.error(err.response?.data?.message || "Signup failed")
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="bg-white p-6 rounded-lg shadow-md w-full max-w-md"
      >
        <h2 className="text-2xl font-bold mb-2 text-center flex items-center justify-center gap-2">
          <UserPlus size={20} />
          Signup
        </h2>

        <p className="text-sm text-gray-500 text-center mb-5">
          Create your account to start rating stores.
        </p>

        <div className="relative mb-3">
          <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className="w-full p-2 pl-10 border rounded"
            required
          />
        </div>

        <div className="relative mb-3">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 pl-10 border rounded"
            required
          />
        </div>

        <div className="relative mb-3">
          <MapPin size={16} className="absolute left-3 top-3 text-gray-400" />
          <textarea
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={handleChange}
            className="w-full p-2 pl-10 border rounded"
            required
          />
        </div>

        <div className="relative mb-4">
          <LockKeyhole size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="w-full p-2 pl-10 border rounded"
            required
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
        >
          Signup
        </button>

        <p className="text-sm mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 hover:underline">
            Login
          </Link>
        </p>

        <p className="text-sm mt-2 text-center">
          <Link to="/" className="text-gray-500 hover:underline">
            Back to home
          </Link>
        </p>
      </form>
    </div>
  )
}
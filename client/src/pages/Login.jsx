import { useState, useContext } from "react"
import API from "../services/api"
import { AuthContext } from "../context/AuthContext"
import { Link, useNavigate } from "react-router-dom"
import { toast } from "react-toastify"
import { LogIn, Mail, LockKeyhole, UserPlus } from "lucide-react"

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" })
  const [loading, setLoading] = useState(false)

  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.email || !form.password) {
      toast.error("Please fill all fields")
      return
    }

    try {
      setLoading(true)

      const res = await API.post("/auth/login", form)

      login(res.data)

      const role = res.data.user.role

      if (role === "ADMIN") navigate("/admin")
      else if (role === "OWNER") navigate("/owner")
      else navigate("/user")

    } catch (err) {
      toast.error(err.response?.data?.message || "Login failed. Try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-4">
      <form 
        onSubmit={handleSubmit} 
        className="p-6 shadow-lg bg-white rounded-lg w-full max-w-sm"
      >
        <h2 className="text-xl mb-4 text-center font-bold flex items-center justify-center gap-2">
          <LogIn size={18} />
          Login
        </h2>

        <p className="text-sm text-gray-500 text-center mb-5">
          Welcome back. Login to continue.
        </p>

        <div className="relative mb-3">
          <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="w-full p-2 pl-10 border rounded"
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
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white p-2 rounded hover:bg-blue-600 flex items-center justify-center gap-2"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="mt-4 text-sm text-center text-gray-600">
          Don&apos;t have an account?{" "}
          <Link to="/signup" className="text-blue-600 hover:underline inline-flex items-center gap-1">
            <UserPlus size={14} />
            Register
          </Link>
        </div>

        <div className="mt-2 text-sm text-center">
          <Link to="/" className="text-gray-500 hover:underline">
            Back to home
          </Link>
        </div>
      </form>
    </div>
  )
}
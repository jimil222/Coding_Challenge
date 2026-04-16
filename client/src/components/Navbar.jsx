import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"
import { KeyRound, LogOut } from "lucide-react"

export default function Navbar() {
  const { logout } = useContext(AuthContext)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/login")
  }

  return (
    <div className="flex justify-between p-4 bg-gray-800 text-white">
      <h1>Store Rating App</h1>

      <div className="flex gap-3">
        <button onClick={() => navigate("/update-password")} className="flex items-center gap-2">
          <KeyRound size={16} />
          Update Password
        </button>

        <button onClick={handleLogout} className="bg-red-500 px-3 rounded flex items-center gap-2">
          <LogOut size={16} />
          Logout
        </button>
      </div>
    </div>
  )
}
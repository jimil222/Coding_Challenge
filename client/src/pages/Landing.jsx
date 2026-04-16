import { Link } from "react-router-dom"
import { Store, ShieldCheck } from "lucide-react"

export default function Landing() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl bg-white rounded-xl shadow-md p-8 md:p-10">
        <div className="flex items-center gap-3 mb-4">
          <Store className="text-blue-600" size={28} />
          <h1 className="text-3xl font-bold text-gray-800">Store Rating App</h1>
        </div>

        <p className="text-gray-600 mb-8 leading-relaxed">
          Rate stores, track feedback, and manage your platform with role-based dashboards
          for users, owners, and admins.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <Link
            to="/login"
            className="px-5 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700 text-center"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="px-5 py-2.5 border border-blue-600 text-blue-600 rounded-md hover:bg-blue-50 text-center"
          >
            Register
          </Link>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200 flex items-center gap-2 text-sm text-gray-500">
          <ShieldCheck size={16} />
          Secure authentication with role-based access control
        </div>
      </div>
    </div>
  )
}

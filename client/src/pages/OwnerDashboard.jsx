import { useEffect, useState } from "react"
import API from "../services/api"
import { toast } from "react-toastify"
import Navbar from "../components/Navbar"
import { RefreshCw, Users, Star, BadgeInfo } from "lucide-react"

export default function OwnerDashboard() {
  const [data, setData] = useState({
    avgRating: 0,
    users: []
  })

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [sortOrder, setSortOrder] = useState("desc") // sort ratings

  const fetchDashboard = async () => {
    try {
      setLoading(true)
      const res = await API.get("/owner/dashboard")
      setData(res.data)
    } catch (err) {
      toast.error("Failed to load dashboard")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDashboard()
  }, [])

  // sorting users by rating
  const sortedUsers = [...data.users].sort((a, b) =>
    sortOrder === "asc" ? a.rating - b.rating : b.rating - a.rating
  )

  if (loading) return <p className="text-center mt-10">Loading...</p>

  return (
    <>
    <Navbar/>
    <div className="p-6 space-y-6">

      <h1 className="text-2xl font-bold flex items-center gap-2">
        <BadgeInfo size={22} />
        Owner Dashboard
      </h1>

      {/* Average Rating */}
      <div className="bg-purple-100 p-4 rounded shadow">
        <h2 className="text-lg font-semibold flex items-center gap-2">
          <Star size={18} />
          Average Rating
        </h2>
        <p className="text-3xl font-bold">
          {Number(data.avgRating || 0).toFixed(1)}
        </p>
      </div>

      {/* Controls */}
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-semibold">
          Users Who Rated Your Store
        </h2>

        <div className="flex gap-2">
          <button
            onClick={() => setSortOrder("asc")}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Low to High
          </button>

          <button
            onClick={() => setSortOrder("desc")}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            High to Low
          </button>

          <button
            onClick={fetchDashboard}
            className="px-3 py-1 bg-blue-500 text-white rounded flex items-center gap-2"
          >
            <RefreshCw size={16} />
            Refresh
          </button>
        </div>
      </div>

      {/* Users Table */}
      {sortedUsers.length === 0 ? (
        <p>No ratings yet</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border rounded shadow">
            <thead className="bg-gray-100">
              <tr>
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Email</th>
                <th className="p-2 border">Rating</th>
              </tr>
            </thead>

            <tbody>
              {sortedUsers.map((user, index) => (
                <tr key={index} className="text-center">
                  <td className="p-2 border">{user.name}</td>
                  <td className="p-2 border">{user.email}</td>
                  <td className="p-2 border font-semibold">
                    <span className="inline-flex items-center gap-2">
                      <Star size={16} />
                      {user.rating}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
    </>
  )
}
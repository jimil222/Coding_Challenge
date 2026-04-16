import { useEffect, useState } from "react"
import API from "../services/api"
import { toast } from "react-toastify"
import Navbar from "../components/Navbar"
import { Store, Star } from "lucide-react"

import StoreCard from "../components/Users/StoreCard"
import SearchBar from "../components/Users/SearchBar"

export default function UserDashboard() {
  const [stores, setStores] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  const fetchStores = async () => {
    try {
      const res = await API.get("/user/stores")
      setStores(res.data)
    } catch {
      toast.error("Failed to fetch stores")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStores()
  }, [])

  const handleRating = async (storeId, rating) => {
    if (!rating) return

    try {
      await API.post("/user/ratings", { storeId, rating })
      toast.success("Rating submitted")
      fetchStores()
    } catch (err) {
      toast.error(err.response?.data?.message || "Error")
    }
  }

  const filteredStores = stores.filter((store) =>
    store.name.toLowerCase().includes(search.toLowerCase()) ||
    store.address.toLowerCase().includes(search.toLowerCase())
  )

  if (loading) return <p className="text-center mt-10">Loading...</p>

  return (
    <>
      <Navbar />

      <div className="p-6 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <Store size={28} />
          Store Listings
        </h1>

        <SearchBar
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {filteredStores.length === 0 ? (
          <p className="text-gray-500">No stores found</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                onRate={handleRating}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}
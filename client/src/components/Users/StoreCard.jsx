import RatingSelect from "./RatingSelect"
import { Star, UserRound } from "lucide-react"

export default function StoreCard({ store, onRate }) {
  return (
    <div className="p-5 bg-white rounded-xl shadow hover:shadow-md transition">

      {/* Store Info */}
      <h2 className="text-xl font-semibold">{store.name}</h2>
      <p className="text-gray-500">{store.address}</p>

      {/* Ratings */}
      <div className="mt-3 space-y-1">
        <p className="flex items-center gap-2">
          <Star size={16} /> <strong>Overall:</strong>{" "}
          {Number(store.avgRating || 0).toFixed(1)}
        </p>

        <p className="flex items-center gap-2">
          <UserRound size={16} /> <strong>Your Rating:</strong>{" "}
          {store.userRating || "Not rated"}
        </p>
      </div>

      {/* Rating */}
      <RatingSelect
        value={store.userRating}
        onChange={(rating) => onRate(store.id, rating)}
      />
    </div>
  )
}
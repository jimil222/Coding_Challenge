import { Star } from "lucide-react"

export default function RatingSelect({ value, onChange }) {
  return (
    <div className="mt-3">
      <p className="text-sm text-gray-500 mb-2">Rate this store</p>
      <div className="flex gap-2 flex-wrap">
        {[1, 2, 3, 4, 5].map((rating) => (
          <button
            key={rating}
            type="button"
            onClick={() => onChange(rating)}
            className={`border rounded-md px-3 py-2 flex items-center gap-1 transition ${
              Number(value) === rating
                ? "bg-blue-500 text-white border-blue-500"
                : "bg-white text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Star size={16} />
            {rating}
          </button>
        ))}
      </div>
    </div>
  )
}

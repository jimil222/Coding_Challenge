export default function Card({ title, value, color }) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-800",
    green: "bg-green-100 text-green-800",
    yellow: "bg-yellow-100 text-yellow-800"
  }

  return (
    <div className={`p-5 rounded-xl shadow ${colorMap[color] || "bg-gray-100"}`}>
      <h2 className="text-sm font-medium">{title}</h2>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  )
}
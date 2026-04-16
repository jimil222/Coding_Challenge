import Card from "../Card"

export default function StatsCards({ data }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card title="Users" value={data.totalUsers} color="blue" />
      <Card title="Stores" value={data.totalStores} color="green" />
      <Card title="Ratings" value={data.totalRatings} color="yellow" />
    </div>
  )
}
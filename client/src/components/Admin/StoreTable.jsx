import Table from "../Table"

export default function StoresTable({ stores }) {
  return (
    <Table
      title="Stores"
      data={stores}
      columns={["name","email","address","avgRating"]}
      isRating
    />
  )
}
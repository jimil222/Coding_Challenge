import Table from "../Table"

export default function UsersTable({ users }) {
  return (
    <Table
      title="Users"
      data={users}
      columns={["name","email","address","role"]}
    />
  )
}
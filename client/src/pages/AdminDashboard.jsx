import { useEffect, useState } from "react"
import API from "../services/api"
import { toast } from "react-toastify"
import Navbar from "../components/Navbar"

import StatsCards from "../components/Admin/Statcards.jsx"
import FilterBar from "../components/Admin/Filterbar.jsx"
import UserForm from "../components/Admin/UserForm.jsx"
import StoreForm from "../components/Admin/StoreForm.jsx"
import UsersTable from "../components/Admin/UserTable.jsx"
import StoresTable from "../components/Admin/StoreTable.jsx"

export default function AdminDashboard() {
  const [data, setData] = useState({})
  const [users, setUsers] = useState([])
  const [stores, setStores] = useState([])

  const [filters, setFilters] = useState({
    name: "", email: "", role: ""
  })

  const [userForm, setUserForm] = useState({})
  const [storeForm, setStoreForm] = useState({})

  const fetchAll = async () => {
    try {
      const query = new URLSearchParams(filters).toString()

      const [d, u, s] = await Promise.all([
        API.get("/admin/dashboard"),
        API.get(`/admin/users?${query}`),
        API.get(`/admin/stores?${query}`)
      ])

      setData(d.data)
      setUsers(u.data)
      setStores(s.data)

    } catch {
      toast.error("Error loading data")
    }
  }

  useEffect(() => { fetchAll() }, [])

  return (
    <>
      <Navbar />

      <div className="p-6 space-y-6 bg-gray-50 min-h-screen">

        <h1 className="text-3xl font-bold">Admin Dashboard</h1>

        <StatsCards data={data} />

        <FilterBar
          filters={filters}
          setFilters={setFilters}
          onApply={fetchAll}
        />

        <div className="grid md:grid-cols-2 gap-6">
          <UserForm
            form={userForm}
            onChange={(e)=>setUserForm({...userForm,[e.target.name]:e.target.value})}
            onSubmit={(e)=>{
              e.preventDefault()
              API.post("/admin/add-user", userForm)
                .then(()=>{ toast.success("User added"); fetchAll() })
            }}
          />

          <StoreForm
            form={storeForm}
            onChange={(e)=>setStoreForm({...storeForm,[e.target.name]:e.target.value})}
            onSubmit={(e)=>{
              e.preventDefault()
              API.post("/admin/add-store", storeForm)
                .then(()=>{ toast.success("Store added"); fetchAll() })
            }}
          />
        </div>

        <UsersTable users={users} />
        <StoresTable stores={stores} />

      </div>
    </>
  )
}
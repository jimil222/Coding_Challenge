import { useState } from "react"
import API from "../services/api"
import { toast } from "react-toastify"

export default function UpdatePassword() {
  const [form, setForm] = useState({
    oldPassword: "",
    newPassword: ""
  })

  const [msg, setMsg] = useState("")

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await API.put("/auth/update-password", form)
      toast.success(res.data.message)
    } catch (err) {
      toast.error(err.response?.data?.message || "Error")
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <form onSubmit={handleSubmit} className="p-6 shadow-lg w-80">

        <h2 className="text-xl mb-4">Update Password</h2>
        <input
          name="oldPassword"
          placeholder="Old Password"
          type="password"
          onChange={handleChange}
          className="w-full mb-3 p-2 border"
        />

        <input
          name="newPassword"
          placeholder="New Password"
          type="password"
          onChange={handleChange}
          className="w-full mb-3 p-2 border"
        />

        <button className="bg-blue-500 text-white p-2 w-full">
          Update
        </button>
      </form>
    </div>
  )
}
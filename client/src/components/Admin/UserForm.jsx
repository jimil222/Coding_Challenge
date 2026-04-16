export default function UserForm({ form, onChange, onSubmit }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">Add User</h2>

      <form onSubmit={onSubmit} className="space-y-2">
        <input name="name" placeholder="Name" onChange={onChange} className="input" />
        <input name="email" placeholder="Email" onChange={onChange} className="input" />
        <input name="password" placeholder="Password" onChange={onChange} className="input" />
        <input name="address" placeholder="Address" onChange={onChange} className="input" />

        <select name="role" onChange={onChange} className="input">
          <option value="OWNER">OWNER</option>
          <option value="ADMIN">ADMIN</option>
        </select>

        <button className="btn-blue">Add User</button>
      </form>
    </div>
  )
}
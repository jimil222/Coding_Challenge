export default function StoreForm({ form, onChange, onSubmit }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">Add Store</h2>

      <form onSubmit={onSubmit} className="space-y-2">
        <input name="name" placeholder="Store Name" onChange={onChange} className="input" />
        <input name="email" placeholder="Email" onChange={onChange} className="input" />
        <input name="address" placeholder="Address" onChange={onChange} className="input" />
        <input name="owner_id" placeholder="Owner ID" onChange={onChange} className="input" />

        <button className="btn-green">Add Store</button>
      </form>
    </div>
  )
}
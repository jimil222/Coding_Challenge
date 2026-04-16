export default function FilterBar({ filters, setFilters, onApply }) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-wrap gap-3">
      <input placeholder="Name"
        onChange={(e)=>setFilters({...filters,name:e.target.value})}
        className="input"
      />

      <input placeholder="Email"
        onChange={(e)=>setFilters({...filters,email:e.target.value})}
        className="input"
      />

      <select
        onChange={(e)=>setFilters({...filters,role:e.target.value})}
        className="input"
      >
        <option value="">All Roles</option>
        <option value="ADMIN">ADMIN</option>
        <option value="OWNER">OWNER</option>
        <option value="USER">USER</option>
      </select>

      <button onClick={onApply} className="btn-blue">
        Apply
      </button>
    </div>
  )
}
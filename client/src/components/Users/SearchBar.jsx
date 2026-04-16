export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search by name or address..."
      value={value}
      onChange={onChange}
      className="mb-6 p-3 border rounded-lg w-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  )
}
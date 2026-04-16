import { useState } from "react"

export default function Table({ title, data, columns, isRating }) {
  const [sortField, setSortField] = useState("")
  const [sortOrder, setSortOrder] = useState("asc")
  const sortableFields = ["name", "email"]

  const handleSort = (field) => {
    if (!sortableFields.includes(field)) return

    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("asc")
    }
  }

  const sortedData = [...data].sort((a, b) => {
    if (!sortField) return 0

    const valA = a[sortField] ?? ""
    const valB = b[sortField] ?? ""

    if (typeof valA === "string") {
      return sortOrder === "asc"
        ? valA.localeCompare(valB)
        : valB.localeCompare(valA)
    }

    return sortOrder === "asc" ? valA - valB : valB - valA
  })

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">{title}</h2>

      <div className="overflow-x-auto">
        <table className="w-full border">

          <thead className="bg-gray-100">
            <tr>
              {columns.map(col => (
                <th
                  key={col}
                  className={`p-2 border capitalize ${
                    sortableFields.includes(col)
                      ? "cursor-pointer hover:bg-gray-200"
                      : "cursor-default"
                  }`}
                  onClick={() => handleSort(col)}
                >
                  {col}

                  {sortField === col && (
                    <span className="ml-1">
                      {sortOrder === "asc" ? "(asc)" : "(desc)"}
                    </span>
                  )}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {sortedData.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-3 text-center">
                  No data found
                </td>
              </tr>
            ) : (
              sortedData.map((item, i) => (
                <tr key={i} className="text-center hover:bg-gray-50">
                  {columns.map(col => (
                    <td key={col} className="p-2 border">
                      {isRating && col === "avgRating"
                        ? Number(item[col] || 0).toFixed(1)
                        : item[col]}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>

        </table>
      </div>
    </div>
  )
}
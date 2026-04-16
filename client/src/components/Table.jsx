export default function Table({ title, data, columns, isRating }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">{title}</h2>

      <div className="overflow-x-auto">
        <table className="w-full border">
          <thead className="bg-gray-100">
            <tr>
              {columns.map(col => (
                <th key={col} className="p-2 border capitalize">
                  {col}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="p-3 text-center">
                  No data found
                </td>
              </tr>
            ) : (
              data.map((item, i) => (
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
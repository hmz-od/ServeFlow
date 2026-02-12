export default function TableCard({ table }: { table: any }) {
  const color =
    table.status === "occupied"
      ? "bg-red-200"
      : table.status === "reserved"
      ? "bg-yellow-200"
      : "bg-green-200"

  return (
    <div className={`p-4 rounded ${color}`}>
      <h3 className="font-bold">Table {table.number}</h3>
      <p className="text-sm">{table.status}</p>
    </div>
  )
}

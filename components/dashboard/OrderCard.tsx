export default function OrderCard({ order }: { order: any }) {
  return (
    <div className="bg-white p-4 rounded shadow">
      <div className="flex justify-between">
        <h3 className="font-bold">Table {order.table_number}</h3>
        <span className="text-sm bg-gray-200 px-2 py-1 rounded">
          {order.status}
        </span>
      </div>

      <p className="mt-2 text-sm text-gray-600">
        Total : {order.total} €
      </p>
    </div>
  )
}

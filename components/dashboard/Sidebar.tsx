export default function Sidebar({
  activeTab,
  setActiveTab,
}: {
  activeTab: string
  setActiveTab: (tab: string) => void
}) {
  const buttonStyle = (tab: string) =>
    `block w-full text-left px-4 py-2 rounded ${
      activeTab === tab ? "bg-black text-white" : "hover:bg-gray-200"
    }`

  return (
    <div className="w-64 bg-white border-r p-4 space-y-2">
      <button onClick={() => setActiveTab("orders")} className={buttonStyle("orders")}>
        Commandes
      </button>

      <button onClick={() => setActiveTab("stats")} className={buttonStyle("stats")}>
        Statistiques
      </button>

      <button onClick={() => setActiveTab("tables")} className={buttonStyle("tables")}>
        Tables
      </button>
    </div>
  )
}

import { Pencil, Trash2, ArrowDownLeft, ArrowUpRight } from "lucide-react";
export default function TransactionTable({
  items,
  onEdit,
  onDelete,
  compact = false,
}) {
  return (
    <div className="table-wrap">
      <table className="w-full text-sm text-left">
        <thead className="text-xs uppercase tracking-wide text-slate-400 bg-slate-50">
          <tr>
            {["Transaction", "Category", "Date", "Amount", ""].map((x, i) => (
              <th key={i} className="px-4 py-3 font-semibold">
                {x}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {items.length === 0 ? (
            <tr>
              <td colSpan="5" className="text-center py-10 text-slate-400">
                No transactions found. Add your first record.
              </td>
            </tr>
          ) : (
            items.slice(0, compact ? 5 : undefined).map((t) => (
              <tr key={t.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`p-2 rounded-lg ${t.type === "INCOME" ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"}`}
                    >
                      {t.type === "INCOME" ? (
                        <ArrowDownLeft size={17} />
                      ) : (
                        <ArrowUpRight size={17} />
                      )}
                    </div>
                    <div>
                      <p className="font-semibold text-slate-700">{t.title}</p>
                      <p className="text-xs text-slate-400">
                        {t.note || t.type.toLowerCase()}
                      </p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-4">
                  <span className="bg-slate-100 text-slate-600 rounded-full px-3 py-1 text-xs">
                    {t.category}
                  </span>
                </td>
                <td className="px-4 py-4 text-slate-500">
                  {new Date(t.date).toLocaleDateString("en-IN")}
                </td>
                <td
                  className={`px-4 py-4 font-bold whitespace-nowrap ${t.type === "INCOME" ? "text-emerald-600" : "text-slate-700"}`}
                >
                  {t.type === "INCOME" ? "+" : "−"}₹
                  {Number(t.amount).toLocaleString("en-IN")}
                </td>
                <td className="px-4 py-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => onEdit?.(t)}
                      className="p-2 text-slate-400 hover:text-brand"
                    >
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => onDelete?.(t.id)}
                      className="p-2 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

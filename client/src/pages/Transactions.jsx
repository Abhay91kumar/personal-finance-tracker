import { useMemo, useState } from "react";
import { Plus, Search } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import TransactionForm from "../components/TransactionForm";
import TransactionTable from "../components/TransactionTable";
import toast from "react-hot-toast";
export default function Transactions() {
  const { transactions, addTransaction, updateTransaction, deleteTransaction } =
    useFinance();
  const [open, setOpen] = useState(false),
    [editing, setEditing] = useState(null),
    [query, setQuery] = useState(""),
    [type, setType] = useState("ALL"),
    [category, setCategory] = useState("ALL");
  const categories = [...new Set(transactions.map((t) => t.category))];
  const items = useMemo(
    () =>
      transactions
        .filter(
          (t) =>
            (type === "ALL" || t.type === type) &&
            (category === "ALL" || t.category === category) &&
            `${t.title} ${t.note || ""}`
              .toLowerCase()
              .includes(query.toLowerCase()),
        )
        .sort((a, b) => new Date(b.date) - new Date(a.date)),
    [transactions, type, category, query],
  );
  const save = async (p) => {
    try {
      if (editing) await updateTransaction(editing.id, p);
      else await addTransaction(p);
      toast.success(editing ? "Transaction updated" : "Transaction added");
      setEditing(null);
    } catch {
      toast.error("Could not save transaction");
    }
  };
  const edit = (t) => {
    setEditing(t);
    setOpen(true);
  };
  const remove = async (id) => {
    if (confirm("Delete this transaction?")) {
      await deleteTransaction(id);
      toast.success("Deleted");
    }
  };
  return (
    <>
      <div className="flex justify-between items-center flex-wrap gap-3 mb-6">
        <div>
          <h1 className="page-title">Transactions</h1>
          <p className="text-sm text-slate-500 mt-1">
            Manage and review all your income and expenses.
          </p>
        </div>
        <button
          onClick={() => {
            setEditing(null);
            setOpen(true);
          }}
          className="btn btn-primary"
        >
          <Plus size={17} />
          Add transaction
        </button>
      </div>
      <section className="card p-4">
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="relative flex-1 min-w-[180px]">
            <Search
              size={16}
              className="absolute left-3 top-3 text-slate-400"
            />
            <input
              className="field pl-9"
              placeholder="Search by description..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
          <select
            className="field w-auto"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="ALL">All types</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expense</option>
          </select>
          <select
            className="field w-auto"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="ALL">All categories</option>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <TransactionTable items={items} onEdit={edit} onDelete={remove} />
        <p className="text-xs text-slate-400 mt-4">
          Showing {items.length} of {transactions.length} transactions
        </p>
      </section>
      <TransactionForm
        open={open}
        editing={editing}
        onClose={() => {
          setOpen(false);
          setEditing(null);
        }}
        onSave={save}
      />
    </>
  );
}

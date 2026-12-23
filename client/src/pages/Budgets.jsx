import { useState } from "react";
import { Plus, Trash2, Target } from "lucide-react";
import { useFinance } from "../context/FinanceContext";
import toast from "react-hot-toast";
export default function Budgets() {
  const { budgets, transactions, addBudget, deleteBudget } = useFinance();
  const [form, setForm] = useState({
    category: "Food",
    amount: "",
    month: new Date().toISOString().slice(0, 7),
  });
  const categories = [
    "Food",
    "Transport",
    "Shopping",
    "Bills",
    "Entertainment",
    "Health",
    "Other",
  ];
  const submit = async (e) => {
    e.preventDefault();
    try {
      await addBudget({ ...form, amount: Number(form.amount) });
      setForm({ ...form, amount: "" });
      toast.success("Budget created");
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not create budget");
    }
  };
  const spent = (b) =>
    transactions
      .filter(
        (t) =>
          t.type === "EXPENSE" &&
          t.category === b.category &&
          t.date?.slice(0, 7) === b.month,
      )
      .reduce((s, t) => s + Number(t.amount), 0);
  return (
    <>
      <div className="mb-6">
        <h1 className="page-title">Budgets</h1>
        <p className="text-sm text-slate-500 mt-1">
          Set monthly spending limits and stay in control.
        </p>
      </div>
      <form onSubmit={submit} className="card p-5 mb-6">
        <h2 className="font-bold mb-4">Create a budget</h2>
        <div className="grid sm:grid-cols-4 gap-3">
          <label className="text-sm">
            Category
            <select
              className="field mt-1"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            Monthly limit (₹)
            <input
              required
              min="1"
              type="number"
              className="field mt-1"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
            />
          </label>
          <label className="text-sm">
            Month
            <input
              required
              type="month"
              className="field mt-1"
              value={form.month}
              onChange={(e) => setForm({ ...form, month: e.target.value })}
            />
          </label>
          <div className="flex items-end">
            <button className="btn btn-primary w-full">
              <Plus size={16} />
              Create budget
            </button>
          </div>
        </div>
      </form>
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {budgets.map((b) => {
          const s = spent(b),
            pct = Math.min(100, (s / Number(b.amount)) * 100);
          return (
            <div className="card p-5" key={b.id}>
              <div className="flex justify-between">
                <div className="flex gap-3">
                  <div className="p-3 rounded-xl bg-violet-50 text-brand">
                    <Target />
                  </div>
                  <div>
                    <h3 className="font-bold">{b.category}</h3>
                    <p className="text-xs text-slate-400">{b.month}</p>
                  </div>
                </div>
                <button
                  onClick={() => deleteBudget(b.id)}
                  className="text-slate-400 hover:text-rose-500"
                >
                  <Trash2 size={17} />
                </button>
              </div>
              <div className="flex justify-between mt-6 text-sm">
                <span className="text-slate-500">
                  Spent ₹{s.toLocaleString("en-IN")}
                </span>
                <b>₹{Number(b.amount).toLocaleString("en-IN")}</b>
              </div>
              <div className="h-2 bg-slate-100 rounded-full mt-3 overflow-hidden">
                <div
                  className={`h-full rounded-full ${pct >= 100 ? "bg-rose-500" : "bg-brand"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <p
                className={`text-xs mt-2 ${pct >= 100 ? "text-rose-500" : "text-slate-400"}`}
              >
                {pct.toFixed(0)}% used · ₹
                {Math.max(0, Number(b.amount) - s).toLocaleString("en-IN")}{" "}
                remaining
              </p>
            </div>
          );
        })}
        {!budgets.length && (
          <div className="card p-10 text-center text-slate-400 md:col-span-2 xl:col-span-3">
            No budgets yet. Create one to start tracking your limits.
          </div>
        )}
      </div>
    </>
  );
}

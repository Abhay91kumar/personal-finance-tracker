import { useEffect, useState } from "react";
const initial = {
  title: "",
  amount: "",
  type: "EXPENSE",
  category: "Food",
  date: new Date().toISOString().slice(0, 10),
  note: "",
};
const categories = [
  "Food",
  "Transport",
  "Shopping",
  "Bills",
  "Entertainment",
  "Health",
  "Salary",
  "Freelance",
  "Other",
];
export default function TransactionForm({ open, onClose, onSave, editing }) {
  const [form, setForm] = useState(initial);
  const [saving, setSaving] = useState(false);
  useEffect(() => {
    setForm(
      editing
        ? {
            ...initial,
            ...editing,
            amount: String(editing.amount),
            date: editing.date?.slice(0, 10) || initial.date,
          }
        : initial,
    );
  }, [editing, open]);
  if (!open) return null;
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave({ ...form, amount: Number(form.amount) });
      onClose();
    } finally {
      setSaving(false);
    }
  };
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/40 grid place-items-center p-4">
      <form
        onSubmit={submit}
        className="bg-white rounded-2xl p-6 w-full max-w-lg shadow-2xl"
      >
        <div className="flex justify-between mb-5">
          <div>
            <h2 className="text-xl font-bold">
              {editing ? "Edit transaction" : "Add transaction"}
            </h2>
            <p className="text-sm text-slate-500">
              Enter the details of your money movement.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 text-xl"
          >
            ×
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <label className="text-sm col-span-2">
            Description
            <input
              required
              name="title"
              value={form.title}
              onChange={change}
              className="field mt-1"
              placeholder="e.g. Grocery shopping"
            />
          </label>
          <label className="text-sm">
            Amount (₹)
            <input
              required
              min="0.01"
              step="0.01"
              type="number"
              name="amount"
              value={form.amount}
              onChange={change}
              className="field mt-1"
            />
          </label>
          <label className="text-sm">
            Type
            <select
              name="type"
              value={form.type}
              onChange={change}
              className="field mt-1"
            >
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
            </select>
          </label>
          <label className="text-sm">
            Category
            <select
              name="category"
              value={form.category}
              onChange={change}
              className="field mt-1"
            >
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
          <label className="text-sm">
            Date
            <input
              required
              type="date"
              name="date"
              value={form.date}
              onChange={change}
              className="field mt-1"
            />
          </label>
          <label className="text-sm col-span-2">
            Note
            <textarea
              name="note"
              value={form.note}
              onChange={change}
              className="field mt-1"
              rows="2"
              placeholder="Optional note"
            />
          </label>
        </div>
        <div className="flex justify-end gap-2 mt-6">
          <button type="button" onClick={onClose} className="btn btn-light">
            Cancel
          </button>
          <button disabled={saving} className="btn btn-primary">
            {saving ? "Saving..." : "Save transaction"}
          </button>
        </div>
      </form>
    </div>
  );
}

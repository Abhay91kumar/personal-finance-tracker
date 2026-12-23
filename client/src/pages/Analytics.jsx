import { useFinance } from "../context/FinanceContext";
import { CategoryChart, MonthlyChart } from "../components/Charts";
export default function Analytics() {
  const { transactions } = useFinance();
  const income = transactions
      .filter((t) => t.type === "INCOME")
      .reduce((s, t) => s + Number(t.amount), 0),
    expense = transactions
      .filter((t) => t.type === "EXPENSE")
      .reduce((s, t) => s + Number(t.amount), 0);
  return (
    <>
      <div className="mb-6">
        <h1 className="page-title">Analytics</h1>
        <p className="text-sm text-slate-500 mt-1">
          Understand your financial patterns.
        </p>
      </div>
      <div className="grid sm:grid-cols-3 gap-4 mb-5">
        {[
          ["Income", income],
          ["Expenses", expense],
          [
            "Savings rate",
            income
              ? `${(((income - expense) / income) * 100).toFixed(1)}%`
              : "0%",
          ],
        ].map(([k, v]) => (
          <div className="card p-5" key={k}>
            <p className="text-sm text-slate-500">{k}</p>
            <p className="text-2xl font-bold mt-2">
              {typeof v === "number" ? `₹${v.toLocaleString("en-IN")}` : v}
            </p>
          </div>
        ))}
      </div>
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="card p-5">
          <h2 className="font-bold mb-4">Monthly income vs expenses</h2>
          <MonthlyChart transactions={transactions} />
        </div>
        <div className="card p-5">
          <h2 className="font-bold mb-4">Expense categories</h2>
          <CategoryChart transactions={transactions} />
        </div>
      </div>
    </>
  );
}

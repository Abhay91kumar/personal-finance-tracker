import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
const COLORS = [
  "#635bff",
  "#22c58b",
  "#ff9f43",
  "#ef5da8",
  "#38a4f8",
  "#9b8afb",
  "#f2c94c",
];
export function CategoryChart({ transactions }) {
  const grouped = transactions
    .filter((t) => t.type === "EXPENSE")
    .reduce((a, t) => {
      a[t.category] = (a[t.category] || 0) + Number(t.amount);
      return a;
    }, {});
  const data = Object.entries(grouped).map(([name, value]) => ({
    name,
    value,
  }));
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={62}
            outerRadius={94}
            paddingAngle={3}
          >
            {data.map((x, i) => (
              <Cell key={x.name} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
        </PieChart>
      </ResponsiveContainer>
      {!data.length && (
        <p className="text-center text-sm text-slate-400 -mt-36">
          No expense data yet
        </p>
      )}
    </div>
  );
}
export function MonthlyChart({ transactions }) {
  const map = {};
  transactions.forEach((t) => {
    const d = new Date(t.date),
      key = d.toLocaleString("en-IN", { month: "short", year: "2-digit" });
    map[key] ??= { month: key, income: 0, expense: 0 };
    map[key][t.type === "INCOME" ? "income" : "expense"] += Number(t.amount);
  });
  const data = Object.values(map).slice(-6);
  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} barGap={7}>
          <CartesianGrid
            strokeDasharray="3 3"
            vertical={false}
            stroke="#edf0f5"
          />
          <XAxis dataKey="month" axisLine={false} tickLine={false} />
          <YAxis axisLine={false} tickLine={false} width={42} />
          <Tooltip formatter={(v) => `₹${Number(v).toLocaleString("en-IN")}`} />
          <Bar dataKey="income" fill="#22c58b" radius={[5, 5, 0, 0]} />
          <Bar dataKey="expense" fill="#ff7b83" radius={[5, 5, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

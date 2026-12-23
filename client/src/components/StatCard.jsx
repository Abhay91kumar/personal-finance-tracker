export default function StatCard({
  title,
  value,
  change,
  icon: Icon,
  tone = "violet",
  prefix = "₹",
}) {
  const tones = {
    violet: "bg-violet-50 text-violet-600",
    green: "bg-emerald-50 text-emerald-600",
    rose: "bg-rose-50 text-rose-600",
    blue: "bg-blue-50 text-blue-600",
  };
  return (
    <div className="card p-5">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="text-2xl font-bold mt-3 tracking-tight">
            {prefix}
            {Number(value || 0).toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
            })}
          </h3>
          <p className="text-xs text-slate-400 mt-2">
            {change || "Updated just now"}
          </p>
        </div>
        <div className={`p-3 rounded-xl ${tones[tone]}`}>
          <Icon size={21} />
        </div>
      </div>
    </div>
  );
}

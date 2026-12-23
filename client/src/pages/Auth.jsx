import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFinance } from "../context/FinanceContext";
import toast from "react-hot-toast";
import { WalletCards, TrendingUp } from "lucide-react";
export default function Auth({ mode }) {
  const isRegister = mode === "register";
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [busy, setBusy] = useState(false);
  const { login, register } = useFinance();
  const nav = useNavigate();
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (isRegister) await register(form);
      else await login({ email: form.email, password: form.password });
      toast.success(isRegister ? "Account created!" : "Welcome back!");
      nav("/");
    } catch (err) {
      toast.error(err.response?.data?.message || "Unable to authenticate");
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white">
      <div className="hidden lg:flex bg-[#171c2e] text-white p-16 flex-col justify-between">
        <div className="flex items-center gap-3 text-xl font-bold">
          <div className="p-2 bg-brand rounded-xl">
            <WalletCards />
          </div>
          FinTrack
        </div>
        <div>
          <div className="text-violet-300 font-semibold mb-4">
            YOUR MONEY. YOUR CLARITY.
          </div>
          <h1 className="text-5xl font-bold leading-tight max-w-lg">
            Make every rupee work for you.
          </h1>
          <p className="text-slate-400 mt-5 max-w-md">
            A clearer view of your income, spending and savings — all in one
            place.
          </p>
          <div className="mt-10 p-6 rounded-2xl bg-white/5 max-w-md">
            <TrendingUp className="text-emerald-400 mb-4" />
            <p className="text-lg">
              Build better money habits with simple insights and thoughtful
              planning.
            </p>
          </div>
        </div>
        <p className="text-xs text-slate-500">© 2026 FinTrack</p>
      </div>
      <div className="grid place-items-center p-6">
        <form onSubmit={submit} className="w-full max-w-md">
          <div className="lg:hidden text-xl font-bold mb-10">FinTrack</div>
          <p className="text-sm font-semibold text-brand">
            PERSONAL FINANCE TRACKER
          </p>
          <h2 className="text-3xl font-bold mt-2">
            {isRegister ? "Create your account" : "Welcome back"}
          </h2>
          <p className="text-slate-500 mt-2 mb-8">
            {isRegister
              ? "Start managing your money with confidence."
              : "Sign in to continue to your dashboard."}
          </p>
          {isRegister && (
            <label className="block text-sm mb-4">
              Full name
              <input
                required
                name="name"
                value={form.name}
                onChange={change}
                className="field mt-2"
                placeholder="Your name"
              />
            </label>
          )}
          <label className="block text-sm mb-4">
            Email address
            <input
              required
              type="email"
              name="email"
              value={form.email}
              onChange={change}
              className="field mt-2"
              placeholder="you@example.com"
            />
          </label>
          <label className="block text-sm mb-6">
            Password
            <input
              required
              minLength="6"
              type="password"
              name="password"
              value={form.password}
              onChange={change}
              className="field mt-2"
              placeholder="At least 6 characters"
            />
          </label>
          <button disabled={busy} className="btn btn-primary w-full py-3">
            {busy
              ? "Please wait..."
              : isRegister
                ? "Create account"
                : "Sign in"}
          </button>
          <p className="text-sm text-center text-slate-500 mt-6">
            {isRegister ? "Already have an account?" : "New to FinTrack?"}{" "}
            <Link
              className="text-brand font-semibold"
              to={isRegister ? "/login" : "/register"}
            >
              {isRegister ? "Sign in" : "Create account"}
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

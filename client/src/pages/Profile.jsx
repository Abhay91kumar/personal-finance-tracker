import { useFinance } from "../context/FinanceContext";
import { UserRound, Mail, ShieldCheck } from "lucide-react";
export default function Profile() {
  const { user } = useFinance();
  return (
    <>
      <div className="mb-6">
        <h1 className="page-title">My profile</h1>
        <p className="text-sm text-slate-500 mt-1">Your account information.</p>
      </div>
      <div className="card p-7 max-w-2xl">
        <div className="w-16 h-16 rounded-2xl bg-violet-100 text-brand grid place-items-center">
          <UserRound size={30} />
        </div>
        <h2 className="text-xl font-bold mt-4">{user?.name}</h2>
        <p className="text-sm text-slate-400">Personal account</p>
        <div className="border-t mt-6 pt-5 space-y-4">
          <div className="flex gap-3 items-center">
            <Mail className="text-slate-400" size={19} />
            <div>
              <p className="text-xs text-slate-400">Email address</p>
              <p className="text-sm font-semibold">{user?.email}</p>
            </div>
          </div>
          <div className="flex gap-3 items-center">
            <ShieldCheck className="text-emerald-500" size={19} />
            <div>
              <p className="text-xs text-slate-400">Account security</p>
              <p className="text-sm font-semibold">JWT secured session</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

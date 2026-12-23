import {useMemo,useState} from 'react';
import {ArrowUpRight,ArrowDownRight,Wallet,Plus,Download,CalendarDays} from 'lucide-react';
import {useFinance} from '../context/FinanceContext';import StatCard from '../components/StatCard';
import {CategoryChart,MonthlyChart} from '../components/Charts';import TransactionTable from '../components/TransactionTable';
import TransactionForm from '../components/TransactionForm';
import toast from 'react-hot-toast';
export default function Dashboard()
{
  const {user,transactions,addTransaction,deleteTransaction}=useFinance();
  const [open,setOpen]=useState(false);
  const totals=useMemo(()=>transactions.reduce((a,t)=>{a[t.type==='INCOME'?'income':'expense']+=Number(t.amount);return a

  },
  {income:0,expense:0}),[transactions]);
  const remove=async id=>{if(!confirm('Delete this transaction?'))return;
    try{await deleteTransaction(id);
      toast.success('Transaction deleted')
    }catch{toast.error('Delete failed')}};
    const exportCsv=()=>{const rows=[['Title','Type','Category','Amount','Date','Note'],...transactions.map(t=>[t.title,t.type,t.category,t.amount,t.date,t.note||''])];const csv=rows.map(r=>r.map(x=>`"${String(x).replaceAll('"','""')}"`).join(',')).join('
');
const a=document.createElement('a');
a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));
a.download='fintrack-transactions.csv';a.click();
URL.revokeObjectURL(a.href)};
return 
<>
<div className="flex flex-wrap items-center justify-between gap-4 mb-7">
  <div>
    <p className="text-sm text-slate-500">{new Date().toLocaleDateString('en-IN',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
      </p>
      <h1 className="page-title mt-1">Good day, {user?.name?.split(' ')[0]||'there'} 👋</h1>
      <p className="text-sm text-slate-500 mt-1">Here’s your financial overview.</p>
      </div>
      <div className="flex gap-2">
        <button onClick={exportCsv} className="btn btn-light"><Download size={17}/>Export</button>
        <button onClick={()=>setOpen(true)} className="btn btn-primary"><Plus size={17}/>Add transaction</button>
        </div>
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-6">
          <StatCard title="Total income" value={totals.income} icon={ArrowDownRight} tone="green" change="Money received"/>
          <StatCard title="Total expenses" value={totals.expense} icon={ArrowUpRight} tone="rose" change="Money spent"/>
          <StatCard title="Available balance" value={totals.income-totals.expense} icon={Wallet} tone="violet" change="Income minus expenses"/>
          </div>
          <div className="grid xl:grid-cols-[1.55fr_1fr] gap-5 mb-6">
            <section className="card p-5">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h2 className="font-bold">Cash flow</h2>
                <p className="text-xs text-slate-400 mt-1">Income vs expenses</p>
                </div>
                <CalendarDays size={18} className="text-slate-400"/>
                </div>
                <MonthlyChart transactions={transactions}/>
                <div className="flex gap-5 text-xs justify-center">
                  <span className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-emerald-500"/>Income</span>
                  <span className="flex items-center gap-2"><i className="w-2 h-2 rounded-full bg-rose-400"/>Expense</span>
                  </div>
                  </section>
                  <section className="card p-5">
                    <h2 className="font-bold">Spending by category</h2>
                    <p className="text-xs text-slate-400 mt-1">Where your money goes</p>
                    <CategoryChart transactions={transactions}/>
                    <div className="flex flex-wrap gap-2">{[...new Set(transactions.filter(t=>t.type==='EXPENSE').map(t=>t.category))].slice(0,5).map((c,i)=><span key={c} className="text-xs bg-slate-100 px-2 py-1 rounded-full">{c}</span>)}
                    </div>
                    </section>
                    </div>
                    <section className="card p-5">
                      <div className="flex justify-between items-center mb-4">
                        <div>
                          <h2 className="font-bold">Recent transactions</h2>
                          <p className="text-xs text-slate-400 mt-1">Your latest money activity</p>
                          </div><a href="/transactions" className="text-sm text-brand font-semibold">View all</a>
                          </div>
                          <TransactionTable items={[...transactions].sort((a,b)=>new Date(b.date)-new Date(a.date))} onDelete={remove} compact/>
                            </section><TransactionForm open={open} onClose={()=>setOpen(false)} onSave={async p=>{await addTransaction(p);toast.success('Transaction added')}}/>
      </>
}

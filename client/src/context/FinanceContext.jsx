import { createContext, useContext, useEffect, useMemo, useState } from "react";
import api from "../services/api";
const FinanceContext = createContext(null);
export function FinanceProvider({ children }) {
  const [user, setUser] = useState(null),
    [transactions, setTransactions] = useState([]),
    [budgets, setBudgets] = useState([]),
    [loading, setLoading] = useState(false);
  const token = localStorage.getItem("fintrack_token");
  const refresh = async () => {
    if (!localStorage.getItem("fintrack_token")) return;
    setLoading(true);
    try {
      const [t, b] = await Promise.all([
        api.get("/transactions"),
        api.get("/budgets"),
      ]);
      setTransactions(t.data);
      setBudgets(b.data);
    } catch (e) {
      if (e.response?.status === 401) logout();
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    if (token) {
      api
        .get("/auth/me")
        .then((r) => setUser(r.data))
        .catch(() => logout());
      refresh();
    }
  }, []);
  const login = async (credentials) => {
    const { data } = await api.post("/auth/login", credentials);
    localStorage.setItem("fintrack_token", data.token);
    setUser(data.user);
    await refresh();
  };
  const register = async (payload) => {
    const { data } = await api.post("/auth/register", payload);
    localStorage.setItem("fintrack_token", data.token);
    setUser(data.user);
    await refresh();
  };
  const logout = () => {
    localStorage.removeItem("fintrack_token");
    setUser(null);
    setTransactions([]);
    setBudgets([]);
  };
  const addTransaction = async (payload) => {
    const { data } = await api.post("/transactions", payload);
    setTransactions((v) => [data, ...v]);
    return data;
  };
  const updateTransaction = async (id, payload) => {
    const { data } = await api.put(`/transactions/${id}`, payload);
    setTransactions((v) => v.map((x) => (x.id === id ? data : x)));
  };
  const deleteTransaction = async (id) => {
    await api.delete(`/transactions/${id}`);
    setTransactions((v) => v.filter((x) => x.id !== id));
  };
  const addBudget = async (payload) => {
    const { data } = await api.post("/budgets", payload);
    setBudgets((v) => [data, ...v]);
  };
  const deleteBudget = async (id) => {
    await api.delete(`/budgets/${id}`);
    setBudgets((v) => v.filter((x) => x.id !== id));
  };
  const value = useMemo(
    () => ({
      user,
      transactions,
      budgets,
      loading,
      login,
      register,
      logout,
      refresh,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      addBudget,
      deleteBudget,
    }),
    [user, transactions, budgets, loading],
  );
  return (
    <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>
  );
}
export const useFinance = () => useContext(FinanceContext);

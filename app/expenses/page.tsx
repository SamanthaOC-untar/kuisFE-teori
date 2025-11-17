"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Expense = {
  id: string;
  name: string;
  amount: number;
  date: string;
  category: string;
  notes?: string;
  paymentMethod?: string;
};

const STORAGE_KEY = "expenses";

function loadExpenses(): Expense[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Expense[];
  } catch {
    return [];
  }
}

function saveExpenses(expenses: Expense[]) {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
}

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);

  useEffect(() => {
    const data = loadExpenses();
    // urutkan dari tanggal terbaru
    data.sort((a, b) => b.date.localeCompare(a.date));
    setExpenses(data);
  }, []);

  const handleDelete = (id: string) => {
    const confirmed = confirm("Yakin ingin menghapus pengeluaran ini?");
    if (!confirmed) return;

    const next = expenses.filter((e) => e.id !== id);
    setExpenses(next);
    saveExpenses(next);
  };

  return (
    <div className="container">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2 className="fw-bold mb-1 text-gradient">Daftar Pengeluaran</h2>
        </div>
        <Link href="/expenses/new">
          <button className="btn btn-gradient-primary">
            + Tambah Pengeluaran
          </button>
        </Link>
      </div>

      {expenses.length === 0 ? (
        <div className="empty-state card border-0">
          <div className="card-body text-center">
            <p className="mb-2">Belum ada pengeluaran yang tercatat.</p>
          </div>
        </div>
      ) : (
        <div className="row g-3">
          {expenses.map((expense) => (
            <div className="col-md-6 col-lg-4" key={expense.id}>
              <div className="card card-expense border-0 h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <div>
                      <h5 className="card-title mb-1">{expense.name}</h5>
                      <small className="text-muted">
                        {expense.date || "Tanggal tidak tersedia"}
                      </small>
                    </div>
                    <span className="badge badge-category">
                      {expense.category || "Tanpa kategori"}
                    </span>
                  </div>

                  <p className="mb-2 fw-semibold">
                    Rp{" "}
                    {expense.amount.toLocaleString("id-ID", {
                      maximumFractionDigits: 0,
                    })}
                  </p>

                  <div className="mt-auto d-flex justify-content-between">
                    <Link href={`/expenses/${expense.id}`}>
                      <button className="btn btn-outline-purple btn-sm">
                        Detail
                      </button>
                    </Link>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => handleDelete(expense.id)}
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// app/expenses/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Expense = {
  id: number;
  name: string;
  amount: number;
  date: string;
  category: string;
  notes: string | null;
  paymentMethod: string | null;
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch("/api/expenses");
      const data = await res.json().catch(() => []);

      if (!res.ok) {
        throw new Error(
          (data as any).error || "Gagal memuat data pengeluaran."
        );
      }

      setExpenses(data as Expense[]);
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: number) => {
    const confirmed = confirm("Yakin ingin menghapus pengeluaran ini?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/expenses/${id}`, { method: "DELETE" });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus pengeluaran.");
      }

      setExpenses((prev) => prev.filter((e) => e.id !== id));
    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan saat menghapus.");
    }
  };

  return (
    <div className="container">
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h2 className="fw-bold mb-1 text-gradient">Daftar Pengeluaran</h2>
          <p className="text-muted mb-0">
            Menampilkan list nama dan tanggal pengeluaran.
          </p>
        </div>
        <Link href="/expenses/new">
          <button className="btn btn-gradient-primary">
            + Tambah Pengeluaran
          </button>
        </Link>
      </div>

      {loading && <p>Sedang memuat data...</p>}

      {error && (
        <div className="alert alert-danger py-2 small my-2">{error}</div>
      )}

      {!loading && !error && expenses.length === 0 && (
        <div className="empty-state card border-0">
          <div className="card-body text-center">
            <p className="mb-2">Belum ada pengeluaran yang tercatat.</p>
            <Link href="/expenses/new">
              <button className="btn btn-gradient-primary btn-sm">
                Tambah pengeluaran pertama
              </button>
            </Link>
          </div>
        </div>
      )}

      {!loading && !error && expenses.length > 0 && (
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

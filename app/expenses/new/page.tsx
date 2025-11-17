"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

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

export default function NewExpensePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !amount || !date || !category) {
      setError("Nama, jumlah, tanggal, dan kategori wajib diisi.");
      return;
    }

    const newExpense: Expense = {
      id: Date.now().toString(),
      name,
      amount: Number(amount),
      date,
      category,
      notes: notes || undefined,
      paymentMethod: paymentMethod || undefined,
    };

    const existing = loadExpenses();
    const updated = [...existing, newExpense];
    saveExpenses(updated);

    router.push("/expenses");
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card card-form border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="mb-1 fw-bold text-gradient">Form Pengeluaran</h2>

              {error && (
                <div className="alert alert-danger py-2 small">{error}</div>
              )}

              <form onSubmit={handleSubmit} className="row g-3">
                <div className="col-12">
                  <label className="form-label">Nama Pengeluaran</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Makan siang di kantin"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Jumlah (Rp)</label>
                  <input
                    type="number"
                    className="form-control"
                    placeholder="Contoh: 25000"
                    value={amount}
                    onChange={(e) =>
                      setAmount(e.target.value === "" ? "" : Number(e.target.value))
                    }
                    min={0}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Tanggal</label>
                  <input
                    type="date"
                    className="form-control"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                  />
                </div>

                <div className="col-md-6">
                  <label className="form-label">Kategori</label>
                  <select
                    className="form-select"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">Pilih kategori...</option>
                    <option value="Makan & Minum">Makan &amp; Minum</option>
                    <option value="Transportasi">Transportasi</option>
                    <option value="Belanja">Belanja</option>
                    <option value="Hiburan">Hiburan</option>
                    <option value="Tagihan">Tagihan</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>

                <div className="col-md-6">
                  <label className="form-label">Metode Pembayaran (opsional)</label>
                  <select
                    className="form-select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="">Pilih metode...</option>
                    <option value="Tunai">Tunai</option>
                    <option value="Debit">Debit</option>
                    <option value="E-Wallet">E-Wallet</option>
                    <option value="Transfer">Transfer</option>
                  </select>
                </div>

                <div className="col-12">
                  <label className="form-label">Catatan (opsional)</label>
                  <textarea
                    className="form-control"
                    rows={3}
                    placeholder="Contoh: Paket hemat, diskon 10%."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                  />
                </div>

                <div className="col-12 d-flex justify-content-between mt-3">
                  <button
                    type="button"
                    className="btn btn-outline-purple"
                    onClick={() => router.back()}
                  >
                    Kembali
                  </button>
                  <button type="submit" className="btn btn-gradient-primary">
                    Simpan Pengeluaran
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

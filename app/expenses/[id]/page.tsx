"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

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

export default function ExpenseDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [original, setOriginal] = useState<Expense | null>(null);

  // field yang bisa diedit (fokus ke data selain nama & tanggal)
  const [amount, setAmount] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const all = loadExpenses();
    const found = all.find((e) => e.id === params.id);
    if (!found) {
      setError("Data pengeluaran tidak ditemukan.");
      return;
    }
    setOriginal(found);
    setAmount(found.amount);
    setCategory(found.category);
    setNotes(found.notes ?? "");
    setPaymentMethod(found.paymentMethod ?? "");
  }, [params.id]);

  const handleSave = () => {
    if (!original) return;
    setError(null);

    if (!amount || !category) {
      setError("Jumlah dan kategori tidak boleh kosong.");
      return;
    }

    const all = loadExpenses();
    const idx = all.findIndex((e) => e.id === original.id);
    if (idx === -1) {
      setError("Gagal menyimpan: data tidak ditemukan.");
      return;
    }

    all[idx] = {
      ...original,
      amount: Number(amount),
      category,
      notes: notes || undefined,
      paymentMethod: paymentMethod || undefined,
    };

    saveExpenses(all);
    setOriginal(all[idx]);
    alert("Perubahan berhasil disimpan.");
  };

  const handleDelete = () => {
    if (!original) return;
    const confirmed = confirm("Yakin ingin menghapus pengeluaran ini?");
    if (!confirmed) return;

    const all = loadExpenses();
    const next = all.filter((e) => e.id !== original.id);
    saveExpenses(next);
    router.push("/expenses");
  };

  if (!original && !error) {
    return (
      <div className="container">
        <p>Memuat data pengeluaran...</p>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card card-form border-0">
            <div className="card-body p-4 p-md-5">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h2 className="fw-bold mb-1 text-gradient">
                    Detail Pengeluaran
                  </h2>
                  {original && (
                    <p className="small text-muted mb-0">
                      <strong>{original.name}</strong> • Tanggal:{" "}
                      {original.date || "-"}
                    </p>
                  )}
                </div>
                <button
                  className="btn btn-outline-danger btn-sm"
                  onClick={handleDelete}
                  disabled={!original}
                >
                  Hapus
                </button>
              </div>

              {error && (
                <div className="alert alert-danger py-2 small">{error}</div>
              )}

              {original && (
                <>
                  <p className="mb-3 small text-muted">
                    Halaman ini menampilkan dan mengedit data{" "}
                    <strong>selain nama dan tanggal</strong> pengeluaran, yaitu
                    jumlah, kategori, metode pembayaran, dan catatan.
                  </p>

                  <div className="row g-3">
                    <div className="col-md-6">
                      <label className="form-label">Jumlah (Rp)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={amount}
                        onChange={(e) =>
                          setAmount(
                            e.target.value === "" ? "" : Number(e.target.value)
                          )
                        }
                        min={0}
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
                      <label className="form-label">
                        Metode Pembayaran (opsional)
                      </label>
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
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                      />
                    </div>

                    <div className="col-12 d-flex justify-content-between mt-3">
                      <button
                        type="button"
                        className="btn btn-outline-purple"
                        onClick={() => router.push("/expenses")}
                      >
                        Kembali ke Daftar
                      </button>
                      <button
                        type="button"
                        className="btn btn-gradient-primary"
                        onClick={handleSave}
                      >
                        Simpan Perubahan
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

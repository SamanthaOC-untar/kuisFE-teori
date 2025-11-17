// app/expenses/[id]/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

type Expense = {
  id: number;
  name: string;
  amount: number;
  date: string;
  category: string;
  notes: string | null;
  paymentMethod: string | null;
};

export default function ExpenseDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const [original, setOriginal] = useState<Expense | null>(null);
  const [amount, setAmount] = useState<number | "">("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const loadDetail = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetch(`/api/expenses/${params.id}`);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Gagal memuat data pengeluaran.");
      }

      const exp = data as Expense;
      setOriginal(exp);
      setAmount(exp.amount);
      setCategory(exp.category);
      setNotes(exp.notes ?? "");
      setPaymentMethod(exp.paymentMethod ?? "");
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.id]);

  const handleSave = async () => {
    if (!original) return;
    if (!amount || !category) {
      setError("Jumlah dan kategori tidak boleh kosong.");
      return;
    }

    try {
      setError(null);

      const res = await fetch(`/api/expenses/${original.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: Number(amount),
          category,
          notes,
          paymentMethod,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan perubahan.");
      }

      const updated = data as Expense;
      setOriginal(updated);
      alert("Perubahan berhasil disimpan.");
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan saat menyimpan.");
    }
  };

  const handleDelete = async () => {
    if (!original) return;
    const confirmed = confirm("Yakin ingin menghapus pengeluaran ini?");
    if (!confirmed) return;

    try {
      const res = await fetch(`/api/expenses/${original.id}`, {
        method: "DELETE",
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Gagal menghapus pengeluaran.");
      }

      router.push("/expenses");
    } catch (err: any) {
      alert(err.message || "Terjadi kesalahan saat menghapus.");
    }
  };

  if (loading) {
    return (
      <div className="container">
        <p>Memuat data pengeluaran...</p>
      </div>
    );
  }

  if (error && !original) {
    return (
      <div className="container">
        <div className="alert alert-danger mt-3">{error}</div>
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
                    Halaman ini mengedit data{" "}
                    <strong>selain nama dan tanggal</strong>: jumlah, kategori,
                    metode pembayaran, dan catatan.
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

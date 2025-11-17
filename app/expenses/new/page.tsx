// app/expenses/new/page.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function NewExpensePage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [amount, setAmount] = useState<number | "">("");
  const [date, setDate] = useState("");
  const [category, setCategory] = useState("");
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name || !amount || !date || !category) {
      setError("Nama, jumlah, tanggal, dan kategori wajib diisi.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          amount: Number(amount),
          date,
          category,
          notes,
          paymentMethod,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || "Gagal menyimpan pengeluaran.");
      }

      router.push("/expenses");
    } catch (err: any) {
      setError(err.message || "Terjadi kesalahan.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-7">
          <div className="card card-form border-0">
            <div className="card-body p-4 p-md-5">
              <h2 className="mb-1 fw-bold text-gradient">Form Pengeluaran</h2>
              <p className="text-muted mb-4">
                Masukkan detail pengeluaran yang ingin kamu catat.
              </p>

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
                      setAmount(
                        e.target.value === "" ? "" : Number(e.target.value)
                      )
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
                    disabled={loading}
                  >
                    Kembali
                  </button>
                  <button
                    type="submit"
                    className="btn btn-gradient-primary"
                    disabled={loading}
                  >
                    {loading ? "Menyimpan..." : "Simpan Pengeluaran"}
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

import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center home-hero">
        <div className="col-lg-7">
          <div className="card card-hero border-0 text-center">
            <div className="card-body p-4 p-md-5">
              <h1 className="fw-bold mb-2 text-gradient">404</h1>
              <p className="lead mb-3">Halaman tidak ditemukan</p>
              <p className="text-muted mb-4">
                Sepertinya kamu tersesat di jalur pengeluaran yang tidak tercatat.
                Coba kembali ke beranda atau lihat daftar pengeluaranmu.
              </p>

              <div className="d-flex justify-content-center gap-3">
                <Link href="/">
                  <button className="btn btn-gradient-primary">
                    Kembali ke Home
                  </button>
                </Link>
                <Link href="/expenses">
                  <button className="btn btn-outline-purple">
                    Lihat Pengeluaran
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

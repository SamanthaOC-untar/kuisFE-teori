import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container">
      <div className="row justify-content-center align-items-center home-hero">
        <div className="col-lg-8">
          <div className="card card-hero border-0">
            <div className="card-body p-4 p-md-5">
              <span className="badge badge-soft-purple mb-3">
                Aplikasi Pencatatan Pengeluaran
              </span>

              <h1 className="fw-bold mb-2 text-gradient">
                Samantha Oprah Colin
              </h1>
              <p className="lead mb-1">NIM: 535240102</p>
              <p className="mb-4 text-muted">
                Tema aplikasi: <strong>Pencatatan Pengeluaran</strong>
              </p>
              
              <div className="d-flex flex-wrap gap-3">
                <Link href="/expenses/new">
                  <button className="btn btn-gradient-primary btn-lg">
                    + Tambah Pengeluaran
                  </button>
                </Link>

                <Link href="/expenses">
                  <button className="btn btn-outline-purple btn-lg">
                    Lihat Daftar Pengeluaran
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

import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-pink shadow-sm">
      <div className="container">
        <Link href="/" className="navbar-brand fw-bold">
          Samantha&apos;s Expense Tracker
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon navbar-toggler-icon-custom"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link href="/" className="nav-link">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/expenses" className="nav-link">
                Pengeluaran
              </Link>
            </li>
            <li className="nav-item">
              <Link href="/explore" className="nav-link">
                Explore
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

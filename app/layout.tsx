import type { Metadata } from "next";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Navbar from "../components/navbar";

export const metadata: Metadata = {
  title: "Expense Tracker - Samantha",
  description: "Aplikasi pencatatan pengeluaran sederhana",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>
        <Navbar />
        <main className="py-4 page-background">{children}</main>
      </body>
    </html>
  );
}

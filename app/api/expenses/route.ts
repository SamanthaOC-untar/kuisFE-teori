// app/api/expenses/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET() {
  try {
    const expenses = await prisma.expense.findMany({
      orderBy: { date: "desc" },
    });
    return NextResponse.json(expenses);
  } catch (error) {
    console.error("GET /api/expenses error:", error);
    return NextResponse.json(
      { error: "Gagal memuat data pengeluaran." },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, amount, date, category, notes, paymentMethod } = body;

    if (!name || !amount || !date || !category) {
      return NextResponse.json(
        { error: "Nama, jumlah, tanggal, dan kategori wajib diisi." },
        { status: 400 }
      );
    }

    const newExpense = await prisma.expense.create({
      data: {
        name,
        amount: Number(amount),
        date,
        category,
        notes: notes || null,
        paymentMethod: paymentMethod || null,
      },
    });

    return NextResponse.json(newExpense, { status: 201 });
  } catch (error) {
    console.error("POST /api/expenses error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan pengeluaran." },
      { status: 500 }
    );
  }
}

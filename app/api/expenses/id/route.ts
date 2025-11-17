// app/api/expenses/[id]/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type RouteParams = {
  params: { id: string };
};

export async function GET(_req: Request, { params }: RouteParams) {
  const id = Number(params.id);

  try {
    const expense = await prisma.expense.findUnique({
      where: { id },
    });

    if (!expense) {
      return NextResponse.json(
        { error: "Data pengeluaran tidak ditemukan." },
        { status: 404 }
      );
    }

    return NextResponse.json(expense);
  } catch (error) {
    console.error("GET /api/expenses/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal memuat detail pengeluaran." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request, { params }: RouteParams) {
  const id = Number(params.id);

  try {
    const body = await request.json();
    const { amount, category, notes, paymentMethod } = body;

    if (!amount || !category) {
      return NextResponse.json(
        { error: "Jumlah dan kategori tidak boleh kosong." },
        { status: 400 }
      );
    }

    const existing = await prisma.expense.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Data pengeluaran tidak ditemukan." },
        { status: 404 }
      );
    }

    const updated = await prisma.expense.update({
      where: { id },
      data: {
        amount: Number(amount),
        category,
        notes: notes || null,
        paymentMethod: paymentMethod || null,
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("PUT /api/expenses/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menyimpan perubahan pengeluaran." },
      { status: 500 }
    );
  }
}

export async function DELETE(_req: Request, { params }: RouteParams) {
  const id = Number(params.id);

  try {
    const existing = await prisma.expense.findUnique({ where: { id } });
    if (!existing) {
      return NextResponse.json(
        { error: "Data pengeluaran tidak ditemukan." },
        { status: 404 }
      );
    }

    await prisma.expense.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/expenses/[id] error:", error);
    return NextResponse.json(
      { error: "Gagal menghapus pengeluaran." },
      { status: 500 }
    );
  }
}

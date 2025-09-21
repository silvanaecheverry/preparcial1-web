import { NextResponse } from "next/server";
import { AUTHORS } from "../route";

// GET /api/authors/[id]
export async function GET(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const author = AUTHORS.find(a => a.id === id);
  if (!author) {
    return NextResponse.json({ error: "Autor no encontrado" }, { status: 404 });
  }
  return NextResponse.json(author);
}

// PUT /api/authors/[id]
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const body = await req.json();

  const index = AUTHORS.findIndex(a => a.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Autor no encontrado" }, { status: 404 });
  }

  AUTHORS[index] = { ...AUTHORS[index], ...body };
  return NextResponse.json(AUTHORS[index]);
}

// DELETE /api/authors/[id]
export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  const id = Number(params.id);
  const index = AUTHORS.findIndex(a => a.id === id);

  if (index === -1) {
    return NextResponse.json({ error: "Autor no encontrado" }, { status: 404 });
  }

  const deleted = AUTHORS.splice(index, 1)[0];
  return NextResponse.json(deleted);
}
import { addPdf, deleteDoc, listDocs } from "@/lib/rag";

const MAX_BYTES = 20 * 1024 * 1024;

export async function GET() {
  return Response.json(await listDocs());
}

export async function POST(req: Request) {
  const file = (await req.formData()).get("file");
  if (!(file instanceof File) || file.type !== "application/pdf") {
    return Response.json({ error: "Please upload a PDF file." }, { status: 400 });
  }
  if (file.size > MAX_BYTES) return Response.json({ error: "PDF must be under 20 MB." }, { status: 400 });
  try {
    return Response.json(await addPdf(file.name, new Uint8Array(await file.arrayBuffer())));
  } catch (e) {
    return Response.json({ error: (e as Error).message }, { status: 422 });
  }
}

export async function DELETE(req: Request) {
  const id = new URL(req.url).searchParams.get("id");
  if (!id) return Response.json({ error: "Missing id" }, { status: 400 });
  await deleteDoc(id);
  return new Response(null, { status: 204 });
}

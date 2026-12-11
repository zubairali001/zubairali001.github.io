import { pipeline, type FeatureExtractionPipeline } from "@huggingface/transformers";
import { extractText, getDocumentProxy } from "unpdf";
import { randomUUID } from "crypto";
import fs from "fs/promises";
import path from "path";

export type Doc = { id: string; name: string; pages: number; chunks: number };
type Chunk = { docId: string; docName: string; page: number; text: string; vec: number[] };
type Store = { docs: Doc[]; chunks: Chunk[] };

// ponytail: JSON file + linear cosine scan. Fine to ~10k chunks; swap for MongoDB Atlas Vector Search past that.
const STORE_PATH = path.join(process.cwd(), "data", "store.json");

async function load(): Promise<Store> {
  try {
    return JSON.parse(await fs.readFile(STORE_PATH, "utf8"));
  } catch {
    return { docs: [], chunks: [] };
  }
}

async function save(store: Store) {
  await fs.mkdir(path.dirname(STORE_PATH), { recursive: true });
  await fs.writeFile(STORE_PATH, JSON.stringify(store));
}

// Local embedding model (runs on the server, no API key). Loaded once per process.
let embedder: Promise<FeatureExtractionPipeline> | null = null;
async function embed(texts: string[]): Promise<number[][]> {
  embedder ??= pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2");
  const out = await (await embedder)(texts, { pooling: "mean", normalize: true });
  return out.tolist() as number[][];
}

// Split each page into overlapping ~800-char chunks, keeping the page number for citations.
export function chunkPages(pages: string[], size = 800, overlap = 150) {
  const chunks: { page: number; text: string }[] = [];
  pages.forEach((raw, i) => {
    const text = raw.replace(/\s+/g, " ").trim();
    for (let start = 0; start < text.length; start += size - overlap) {
      chunks.push({ page: i + 1, text: text.slice(start, start + size) });
      if (start + size >= text.length) break;
    }
  });
  return chunks;
}

export async function addPdf(name: string, bytes: Uint8Array): Promise<Doc> {
  const pdf = await getDocumentProxy(bytes);
  const { totalPages, text } = await extractText(pdf, { mergePages: false });
  const pieces = chunkPages(text);
  if (!pieces.length) throw new Error("No text found in this PDF (scanned image PDFs aren't supported yet).");

  const vecs: number[][] = [];
  for (let i = 0; i < pieces.length; i += 32) vecs.push(...(await embed(pieces.slice(i, i + 32).map((p) => p.text))));

  const doc: Doc = { id: randomUUID(), name, pages: totalPages, chunks: pieces.length };
  const store = await load();
  store.docs.push(doc);
  store.chunks.push(...pieces.map((p, i) => ({ docId: doc.id, docName: name, page: p.page, text: p.text, vec: vecs[i] })));
  await save(store);
  return doc;
}

export async function listDocs() {
  return (await load()).docs;
}

export async function deleteDoc(id: string) {
  const store = await load();
  await save({ docs: store.docs.filter((d) => d.id !== id), chunks: store.chunks.filter((c) => c.docId !== id) });
}

export async function search(query: string, k = 6) {
  const store = await load();
  if (!store.chunks.length) return [];
  const [q] = await embed([query]);
  // Vectors are normalized, so dot product = cosine similarity.
  return store.chunks
    .map((c) => ({ ...c, score: c.vec.reduce((s, v, i) => s + v * q[i], 0) }))
    .sort((a, b) => b.score - a.score)
    .slice(0, k)
    .map(({ vec: _vec, ...rest }) => rest);
}

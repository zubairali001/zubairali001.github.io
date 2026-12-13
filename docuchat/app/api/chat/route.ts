import Anthropic from "@anthropic-ai/sdk";
import { search } from "@/lib/rag";

const client = new Anthropic(); // reads ANTHROPIC_API_KEY (or an `ant auth login` profile)

const SYSTEM = `You answer questions about the user's uploaded documents.
Use only the provided search results. Cite them for every factual claim.
If the answer isn't in the search results, say you couldn't find it in the documents. Keep answers concise.`;

type Turn = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: Turn[] };
  const question = messages.at(-1)?.content?.trim();
  if (!question) return Response.json({ error: "Empty question" }, { status: 400 });

  const hits = await search(question);
  if (!hits.length) return Response.json({ error: "Upload a PDF first." }, { status: 400 });

  // Earlier turns go back as plain text; only the new question carries retrieved chunks.
  const history: Anthropic.Beta.BetaMessageParam[] = messages.slice(0, -1).map((m) => ({ role: m.role, content: m.content }));
  const results: Anthropic.Beta.BetaSearchResultBlockParam[] = hits.map((h) => ({
    type: "search_result",
    source: `${h.docName}#page=${h.page}`,
    title: `${h.docName} — page ${h.page}`,
    content: [{ type: "text", text: h.text }],
    citations: { enabled: true },
  }));

  const stream = client.beta.messages.stream({
    model: "claude-opus-5-5",
    max_tokens: 64000,
    output_config: { effort: "medium" },
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", // if a safety classifier declines, the API retries on a fallback model in the same call
    system: SYSTEM,
    messages: [...history, { role: "user", content: [...results, { type: "text", text: question }] }],
  });

  // Newline-delimited JSON: {type:"text"} chunks and {type:"cite"} citations as they arrive.
  const enc = new TextEncoder();
  const body = new ReadableStream({
    async start(controller) {
      const send = (obj: unknown) => controller.enqueue(enc.encode(JSON.stringify(obj) + "\n"));
      try {
        for await (const ev of stream) {
          if (ev.type !== "content_block_delta") continue;
          if (ev.delta.type === "text_delta") send({ type: "text", text: ev.delta.text });
          else if (ev.delta.type === "citations_delta" && ev.delta.citation.type === "search_result_location") {
            const c = ev.delta.citation;
            send({ type: "cite", title: c.title, source: c.source, text: c.cited_text });
          }
        }
        const final = await stream.finalMessage();
        if (final.stop_reason === "refusal") send({ type: "text", text: "\n\n_Sorry, I can't help with that request._" });
      } catch (e) {
        const msg =
          e instanceof Anthropic.AuthenticationError
            ? "Missing or invalid ANTHROPIC_API_KEY — add it to .env.local and restart."
            : e instanceof Anthropic.RateLimitError
              ? "Rate limited — try again in a moment."
              : e instanceof Anthropic.APIError
                ? `Claude API error ${e.status}: ${e.message}`
                : "Connection error — please retry.";
        send({ type: "error", text: msg });
      }
      controller.close();
    },
  });
  return new Response(body, { headers: { "Content-Type": "application/x-ndjson" } });
}

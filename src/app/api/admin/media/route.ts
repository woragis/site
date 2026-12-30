import { readFile } from "node:fs/promises";
import path from "node:path";
import { isLocalAdminRequest } from "@/lib/local-admin";
import { files, mergeNarration, mediaStatus, projectDir, saveMedia, type MediaKind } from "@/lib/project-media";

export const dynamic = "force-dynamic";
const types: Record<MediaKind, string> = { script: "text/markdown; charset=utf-8", audio: "audio/webm", video: "video/mp4", final: "video/mp4" };
const MAX_BYTES = 200 * 1024 * 1024;
const denied = () => new Response("Não encontrado", { status: 404 });
const fail = (error: unknown) => Response.json({ error: error instanceof Error ? error.message : "Falha." }, { status: 400 });

export async function GET(request: Request) {
  if (!isLocalAdminRequest(request)) return denied();
  const query = new URL(request.url).searchParams;
  const slug = query.get("slug") ?? "";
  const kind = query.get("kind") as MediaKind | null;
  try {
    if (!kind) return Response.json(await mediaStatus(slug));
    if (!Object.hasOwn(files, kind)) return denied();
    const data = await readFile(path.join(projectDir(slug), files[kind]));
    return new Response(data, { headers: { "Content-Type": types[kind], "Cache-Control": "no-store" } });
  } catch (error) {
    return fail(error);
  }
}

export async function POST(request: Request) {
  if (!isLocalAdminRequest(request)) return denied();
  try {
    const form = await request.formData();
    const slug = String(form.get("slug") ?? "");
    const action = String(form.get("action") ?? "");
    if (action === "script") {
      await saveMedia(slug, "script", String(form.get("text") ?? ""));
    } else if (action === "audio" || action === "video") {
      const file = form.get("file");
      if (!(file instanceof File) || file.size === 0 || file.size > MAX_BYTES) throw new Error("Arquivo vazio ou grande demais.");
      await saveMedia(slug, action, Buffer.from(await file.arrayBuffer()));
    } else if (action === "merge") {
      await mergeNarration(slug);
    } else {
      throw new Error("Ação desconhecida.");
    }
    return Response.json(await mediaStatus(slug));
  } catch (error) {
    return fail(error);
  }
}

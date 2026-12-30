import { execFile } from "node:child_process";
import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { projects } from "@/content/site";

/** Material de trabalho (roteiros, gravações brutas) fica em .media/, fora do Git. */
const root = path.join(process.cwd(), ".media");
export const files = { script: "roteiro.md", audio: "narracao.webm", video: "tela.mp4", final: "narrado.mp4" } as const;
export type MediaKind = keyof typeof files;

export function projectDir(slug: string): string {
  // o slug vem da URL: só aceita os projetos cadastrados
  if (!projects.some((project) => project.slug === slug)) throw new Error("Projeto desconhecido.");
  return path.join(root, slug);
}

export async function mediaStatus(slug: string) {
  const dir = projectDir(slug);
  const found = new Set(await readdir(dir).catch(() => [] as string[]));
  const script = found.has(files.script) ? await readFile(path.join(dir, files.script), "utf8") : "";
  return { script, audio: found.has(files.audio), video: found.has(files.video), final: found.has(files.final) };
}

export async function saveMedia(slug: string, kind: Exclude<MediaKind, "final">, data: Buffer | string) {
  const dir = projectDir(slug);
  await mkdir(dir, { recursive: true });
  const target = path.join(dir, files[kind]);
  await writeFile(`${target}.tmp`, data);
  await rename(`${target}.tmp`, target);
}

const run = promisify(execFile);

async function seconds(file: string) {
  const { stdout } = await run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]);
  const value = Number(stdout.trim());
  if (!Number.isFinite(value) || value <= 0) throw new Error("Não consegui medir a duração.");
  return value;
}

/** Junta a tela e a narração; o resultado dura o que for mais longo (quadro parado ou silêncio). */
export async function mergeNarration(slug: string) {
  const dir = projectDir(slug);
  const video = path.join(dir, files.video);
  // o WebM do navegador não informa a duração: converte para WAV antes de medir
  const audio = path.join(dir, "narracao.wav");
  await run("ffmpeg", ["-y", "-loglevel", "error", "-i", path.join(dir, files.audio), audio]);
  const length = Math.max(await seconds(video), await seconds(audio));
  await run("ffmpeg", [
    "-y", "-loglevel", "error", "-i", video, "-i", audio,
    "-filter_complex", "[0:v]tpad=stop_mode=clone:stop_duration=600[v];[1:a]apad[a]",
    "-map", "[v]", "-map", "[a]", "-t", String(length),
    "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-movflags", "+faststart",
    path.join(dir, files.final),
  ]);
}

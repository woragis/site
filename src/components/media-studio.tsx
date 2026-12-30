"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Status = { script: string; audio: boolean; video: boolean; final: boolean };

export function MediaStudio({ catalog }: { catalog: { slug: string; title: string }[] }) {
  const [slug, setSlug] = useState(catalog[0]?.slug ?? "");
  const [status, setStatus] = useState<Status | null>(null);
  const [script, setScript] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [recording, setRecording] = useState(false);
  const [version, setVersion] = useState(0);
  const recorder = useRef<MediaRecorder | null>(null);

  useEffect(() => {
    let current = true;
    fetch(`/api/admin/media?slug=${slug}`)
      .then((response) => response.json())
      .then((data: Status) => { if (current) { setStatus(data); setScript(data.script); } })
      .catch(() => current && setMessage("Não consegui carregar."));
    return () => { current = false; };
  }, [slug]);

  const send = useCallback(async (action: string, extra: Record<string, string | Blob>, done: string) => {
    const form = new FormData();
    form.set("slug", slug);
    form.set("action", action);
    for (const [key, value] of Object.entries(extra)) form.set(key, value);
    setBusy(true);
    const response = await fetch("/api/admin/media", { method: "POST", body: form });
    const data = await response.json().catch(() => ({ error: "Falha." }));
    setBusy(false);
    if (!response.ok) return setMessage(data.error);
    setStatus(data);
    setVersion((value) => value + 1);
    setMessage(done);
  }, [slug]);

  async function toggleRecording() {
    if (recording) return recorder.current?.stop();
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const next = new MediaRecorder(stream, { mimeType: "audio/webm" });
      next.ondataavailable = (event) => chunks.push(event.data);
      next.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setRecording(false);
        void send("audio", { file: new Blob(chunks, { type: "audio/webm" }) }, "Narração salva.");
      };
      recorder.current = next;
      next.start();
      setRecording(true);
      setMessage("Gravando. Leia o roteiro e pare quando terminar.");
    } catch {
      setMessage("Sem acesso ao microfone.");
    }
  }

  const source = (kind: string) => `/api/admin/media?slug=${slug}&kind=${kind}&v=${version}`;

  return <>
    <label>Projeto{" "}
      <select value={slug} disabled={recording || busy} onChange={(event) => { setStatus(null); setMessage(""); setSlug(event.target.value); }}>
        {catalog.map((project) => <option key={project.slug} value={project.slug}>{project.title}</option>)}
      </select>
    </label>
    <p role="status">{message}</p>
    <section>
      <h2>1. Roteiro</h2>
      <textarea value={script} onChange={(event) => setScript(event.target.value)} aria-label="Roteiro da narração" />
      <button type="button" disabled={busy || !status} onClick={() => send("script", { text: script }, "Roteiro salvo.")}>Salvar roteiro</button>
    </section>
    <section>
      <h2>2. Narração</h2>
      <button type="button" disabled={busy || !status} onClick={toggleRecording}>{recording ? "Parar" : status?.audio ? "Gravar de novo" : "Gravar"}</button>
      {status?.audio && <audio controls src={source("audio")} />}
    </section>
    <section>
      <h2>3. Gravação da tela (MP4)</h2>
      <input type="file" accept="video/mp4" disabled={busy || !status} aria-label="Enviar gravação da tela"
        onChange={(event) => { const file = event.target.files?.[0]; if (file) void send("video", { file }, "Vídeo salvo."); }} />
      {status?.video && <video controls src={source("video")} />}
    </section>
    <section>
      <h2>4. Vídeo narrado</h2>
      <button type="button" disabled={busy || !status?.audio || !status?.video} onClick={() => send("merge", {}, "Vídeo narrado pronto.")}>{busy ? "Aguarde…" : "Juntar voz e tela"}</button>
      {status?.final && <video controls src={source("final")} />}
    </section>
  </>;
}

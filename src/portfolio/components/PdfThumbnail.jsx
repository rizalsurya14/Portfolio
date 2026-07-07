import { useEffect, useRef, useState } from "react";
import * as pdfjsLib from "pdfjs-dist";
import pdfjsWorker from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorker;

/**
 * Merender halaman pertama sebuah PDF ke <canvas>.
 * Tidak memakai <iframe>/<embed>, jadi tidak akan pernah memicu
 * dialog "Save As" walaupun browser pengunjung di-set untuk selalu
 * mendownload PDF.
 */
export default function PdfThumbnail({ pdfUrl, scale = 1.4, className }) {
  const canvasRef = useRef(null);
  const [status, setStatus] = useState("loading"); // loading | ready | error

  useEffect(() => {
    let cancelled = false;

    async function render() {
      if (!pdfUrl || typeof pdfUrl !== "string") {
        console.error("PdfThumbnail: pdfUrl tidak valid ->", pdfUrl);
        setStatus("error");
        return;
      }
      try {
        setStatus("loading");
        const pdf = await pdfjsLib.getDocument({ url: pdfUrl }).promise;
        const page = await pdf.getPage(1);
        const viewport = page.getViewport({ scale });
        const canvas = canvasRef.current;
        if (!canvas || cancelled) return;

        const context = canvas.getContext("2d");
        canvas.width = viewport.width;
        canvas.height = viewport.height;

        await page.render({ canvasContext: context, viewport }).promise;
        if (!cancelled) setStatus("ready");
      } catch (err) {
        console.error("Gagal merender PDF:", err);
        if (!cancelled) setStatus("error");
      }
    }

    if (pdfUrl) render();
    return () => {
      cancelled = true;
    };
  }, [pdfUrl, scale]);

  if (status === "error") return null;

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        maxWidth: "100%",
        maxHeight: "100%",
        width: "auto",
        height: "auto",
      }}
    />
  );
}

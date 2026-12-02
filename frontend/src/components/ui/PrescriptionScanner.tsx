import { useEffect, useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export function PrescriptionScanner() {
  const id = useId();
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState("");
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function selectImage(image?: File) {
    if (!image) return;
    setText("");
    setStatus("");
    if (
      !["image/jpeg", "image/png"].includes(image.type) ||
      image.size > 10 * 1024 * 1024
    ) {
      setFile(null);
      setError("Choose a JPEG or PNG image up to 10 MB.");
      return;
    }
    setError("");
    setFile(image);
  }

  async function scan() {
    if (!file || busy) return;
    setBusy(true);
    setError("");
    setText("");
    setStatus("Loading scanner…");
    try {
      const [{ createWorker }, { default: workerUrl }, { default: coreUrl }] =
        await Promise.all([
          import("tesseract.js"),
          import("tesseract.js/dist/worker.min.js?url"),
          import("tesseract.js-core/tesseract-core-lstm.wasm.js?url"),
        ]);
      let rejectStartup: (error: unknown) => void;
      const startupFailure = new Promise<never>((_, reject) => {
        rejectStartup = reject;
      });
      const initializing = createWorker("eng", 1, {
        langPath: new URL(
          import.meta.env.BASE_URL + "ocr/",
          window.location.href,
        ).href,
        workerPath: new URL(workerUrl, window.location.href).href,
        corePath: new URL(coreUrl, window.location.href).href,
        workerBlobURL: false,
        errorHandler: (error) => rejectStartup(error),
        logger: ({ status, progress }) => {
          if (status === "recognizing text") {
            setStatus(`Reading text… ${Math.round(progress * 100)}%`);
          }
        },
      });
      const timeout = window.setTimeout(
        () => rejectStartup(new Error("OCR startup timed out.")),
        30000,
      );
      const worker = await Promise.race([initializing, startupFailure])
        .catch((error) => {
          void initializing.then(
            (lateWorker) => lateWorker.terminate(),
            () => undefined,
          );
          throw error;
        })
        .finally(() => window.clearTimeout(timeout));
      try {
        const result = (
          await Promise.race([worker.recognize(file), startupFailure])
        ).data.text.trim();
        setText(result);
        setStatus(
          result ? "Scan complete. Review the text against the image." : "",
        );
        if (!result)
          setError("No readable text found. Try a clearer, upright photo.");
      } finally {
        await worker.terminate();
      }
    } catch {
      setStatus("");
      setError(
        "Could not complete the scan. Reload the page or try another JPEG or PNG image.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("Text copied.");
    } catch {
      setError("Copy is unavailable. Select and copy the text manually.");
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Best for printed English. Handwriting may be misread. Check names,
        doses, and instructions against the image before using the text.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button asChild variant="outline" aria-disabled={busy}>
          <label htmlFor={id + "-upload"}>Choose image</label>
        </Button>
        <input
          id={id + "-upload"}
          type="file"
          accept="image/jpeg,image/png"
          disabled={busy}
          className="sr-only"
          aria-label="Choose image"
          onChange={(event) => {
            selectImage(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <Button asChild variant="outline" aria-disabled={busy}>
          <label htmlFor={id + "-camera"}>Take photo</label>
        </Button>
        <input
          id={id + "-camera"}
          type="file"
          accept="image/jpeg,image/png"
          capture="environment"
          disabled={busy}
          className="sr-only"
          aria-label="Take photo"
          onChange={(event) => {
            selectImage(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <Button type="button" disabled={!file || busy} onClick={scan}>
          {busy ? "Scanning…" : "Scan text"}
        </Button>
      </div>
      <p className="text-xs text-muted-foreground">
        JPEG or PNG, up to 10 MB. The image is processed in this browser.
      </p>
      {status && (
        <p role="status" className="text-sm">
          {status}
        </p>
      )}
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {preview && (
        <div className="grid gap-4 lg:grid-cols-2">
          <img
            src={preview}
            alt="Original image selected for scanning"
            className="max-h-96 w-full rounded-lg border object-contain"
          />
          <div className="space-y-2">
            <label htmlFor={id + "-result"} className="text-sm font-medium">
              Editable scan result
            </label>
            <Textarea
              id={id + "-result"}
              value={text}
              onChange={(event) => setText(event.target.value)}
              rows={9}
              disabled={busy}
            />
            <Button
              type="button"
              variant="outline"
              disabled={!text.trim() || busy}
              onClick={copyText}
            >
              Copy text
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

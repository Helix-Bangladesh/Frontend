"use client";

import { useEffect } from "react";
import * as Sentry from "@sentry/nextjs";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0, fontFamily: "Inter, system-ui, sans-serif", background: "#fff", color: "#0b0b0c" }}>
        <main style={{ maxWidth: 520, margin: "0 auto", padding: "80px 24px", textAlign: "center" }}>
          <p style={{ color: "#e5161d", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", fontSize: 12 }}>
            Helix
          </p>
          <h1 style={{ marginTop: 12, fontSize: 30 }}>Something went wrong</h1>
          <p style={{ color: "#55555b", lineHeight: 1.6 }}>
            The page hit an unexpected error. Your cart and account are safe — please try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{ marginTop: 20, border: 0, borderRadius: 999, background: "#e5161d", color: "#fff", padding: "12px 24px", fontWeight: 600, cursor: "pointer" }}
          >
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}

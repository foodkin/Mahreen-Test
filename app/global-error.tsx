"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error in root layout:", error);
  }, [error]);

  return (
    <html lang="id">
      <body className="min-h-screen flex items-center justify-center p-6">
        <div style={{ maxWidth: "28rem", textAlign: "center" }}>
          <h1 style={{ fontWeight: 900, fontSize: "1.5rem", marginBottom: "0.75rem" }}>
            Terjadi kesalahan
          </h1>
          <p style={{ marginBottom: "1rem" }}>
            Aplikasi gagal dimuat. Silakan coba lagi.
          </p>
          {error.digest && (
            <p style={{ fontFamily: "monospace", fontSize: "0.75rem", marginBottom: "1rem" }}>
              digest: {error.digest}
            </p>
          )}
          <button
            onClick={() => unstable_retry()}
            style={{
              backgroundColor: "#cc0001",
              color: "#fff",
              fontWeight: 700,
              padding: "0.75rem 1.75rem",
              borderRadius: "9999px",
              cursor: "pointer",
            }}
          >
            Coba Lagi
          </button>
        </div>
      </body>
    </html>
  );
}

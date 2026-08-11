"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled error while rendering page:", error);
  }, [error]);

  return (
    <main className="min-h-screen flex items-center justify-center px-6 bg-background">
      <div className="max-w-md text-center flex flex-col gap-4">
        <h1
          className="text-foreground"
          style={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 900,
            fontSize: "1.75rem",
            lineHeight: 1.15,
          }}
        >
          Terjadi kesalahan
        </h1>
        <p className="text-muted-foreground leading-relaxed">
          Halaman ini gagal dimuat. Silakan coba lagi.
        </p>
        {error.digest && (
          <p className="font-mono text-xs text-muted-foreground">
            digest: {error.digest}
          </p>
        )}
        <button
          onClick={() => unstable_retry()}
          className="self-center px-7 py-3 rounded-full text-white font-bold cursor-pointer"
          style={{ backgroundColor: "#cc0001" }}
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}

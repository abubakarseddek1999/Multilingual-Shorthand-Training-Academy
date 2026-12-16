import { Suspense } from "react";
import { PosterStudioClient } from "@/components/PosterStudioClient";

export default function AdminPosterPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-semibold text-slate-500">
          Loading Admin Poster Studio...
        </div>
      }
    >
      <PosterStudioClient />
    </Suspense>
  );
}

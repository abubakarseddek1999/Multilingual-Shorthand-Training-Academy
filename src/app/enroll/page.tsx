import { Suspense } from "react";
import { EnrollClient } from "@/components/EnrollClient";

export default function EnrollPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-semibold text-slate-500">
          Loading Enrollment Form...
        </div>
      }
    >
      <EnrollClient />
    </Suspense>
  );
}

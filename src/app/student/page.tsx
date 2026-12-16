import { Suspense } from "react";
import { StudentPortalClient } from "@/components/StudentPortalClient";

export default function StudentPortalPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm font-semibold text-slate-500">
          Loading Student Course Portal...
        </div>
      }
    >
      <StudentPortalClient />
    </Suspense>
  );
}

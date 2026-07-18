import { Suspense } from "react";
import ExplorerClient from "@/components/ExplorerClient";

// useSearchParams() must be read inside a Suspense boundary in the App Router.
export default function ExperiencesPage() {
  return (
    <Suspense fallback={<p className="text-muted">Loading experiences…</p>}>
      <ExplorerClient />
    </Suspense>
  );
}

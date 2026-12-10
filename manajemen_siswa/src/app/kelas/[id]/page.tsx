"use client";

import { Suspense } from "react";
import { useParams } from "next/navigation";

function KelasIdContent() {
  const { id } = useParams<{ id: string }>();

  return (
    <div>
      <h1>Welcome to the kelas {id}</h1>
      <h2>This is a subheading</h2>
    </div>
  );
}

export default function IdPage() {
  return (
    <Suspense fallback={null}>
      <KelasIdContent />
    </Suspense>
  );
}

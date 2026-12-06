import { Suspense } from "react";
import { AdminShell } from "@/components/admin-shell";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense
      fallback={
        <div className="admin-mesh-bg flex min-h-screen items-center justify-center text-sm text-[#5C6B61]">
          Checking admin session...
        </div>
      }
    >
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}

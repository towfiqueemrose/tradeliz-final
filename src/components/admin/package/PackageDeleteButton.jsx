"use client";

import { useTransition } from "react";
import { Trash2, Loader2 } from "lucide-react";
import { deletePackage } from "@/lib/api";
import { useRouter } from "next/navigation";

export default function PackageDeleteButton({ id }) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const handleDelete = async () => {
    // 🧩 Step 1: Confirmation alert
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this package?"
    );

    if (!confirmDelete) return;

    try {
      // 🧩 Step 2: Call delete API
      await deletePackage(id);

      // 🧩 Step 3: Refresh the page data
      startTransition(() => {
        router.refresh();
      });

      // 🧩 Step 4: Optional success alert
      alert("✅ Package deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Failed to delete package. Please try again.");
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={isPending}
      className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
    >
      {isPending ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Trash2 className="w-4 h-4" />
      )}
      <span>{isPending ? "Deleting..." : "Delete"}</span>
    </button>
  );
}

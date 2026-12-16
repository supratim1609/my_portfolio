"use client";

import { Printer } from "lucide-react";

export default function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print inline-flex items-center gap-2 border border-[#F2EFE9] bg-[#F2EFE9] px-4 py-2 font-mono text-xs uppercase tracking-wider text-[#0C0C0D] transition-colors hover:bg-[#D92B1E] hover:border-[#D92B1E] hover:text-[#F2EFE9] cursor-pointer"
    >
      <Printer size={14} />
      <span>Download / Print PDF</span>
    </button>
  );
}

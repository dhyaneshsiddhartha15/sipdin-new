"use client";

import { t } from "#i18n";
import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";
import { HEAD } from "@/components/shared/styles";
import { ICONB } from "./Fields";

/** A window over the builder. Escape and a tap outside close it, and the keyboard stays inside. */
export default function Window({ title, onClose, children, wide = false, foot }: { title: string; onClose: () => void; children: ReactNode; wide?: boolean; foot?: ReactNode }) {
  const box = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = box.current;
    if (d && !d.open) d.showModal();
    return () => d?.close();
  }, []);
  return (
    <dialog
      ref={box}
      aria-label={title}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onClick={(e) => e.target === box.current && onClose()}
      className={`m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-hidden rounded-t-[22px] bg-white p-0 text-[#14161c] shadow-2xl backdrop:bg-[#0c1020]/55 sm:m-auto sm:rounded-[20px] ${wide ? "sm:w-[min(1040px,94vw)]" : "sm:w-[min(600px,94vw)]"}`}
    >
      <div className="flex max-h-[92dvh] flex-col">
        <div className="flex items-center justify-between gap-4 border-b border-[#e4e6ec] py-3 ps-5 pe-3">
          <h2 className="text-[20px] font-semibold tracking-tight" style={HEAD}>{title}</h2>
          <button type="button" aria-label={t("Close")} onClick={onClose} className={ICONB}><X size={22} /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
        {foot && <div className="border-t border-[#e4e6ec] p-4">{foot}</div>}
      </div>
    </dialog>
  );
}

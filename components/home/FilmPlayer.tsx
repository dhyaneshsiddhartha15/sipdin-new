"use client";

import { useRef, useState, type ReactNode } from "react";
import { X } from "lucide-react";

/**
 * A button that opens a YouTube film in a native <dialog>.
 * Nothing loads from YouTube until the visitor asks for the film.
 */
export default function FilmPlayer({
  id,
  title,
  className = "",
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();

  return (
    <>
      <button type="button" onClick={show} aria-haspopup="dialog" className={`cursor-pointer ${className}`}>
        {children}
      </button>
      <dialog
        ref={dialog}
        aria-label={title}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        className="m-auto w-[min(1120px,calc(100vw-32px))] max-w-none bg-transparent p-0 backdrop:bg-black/85"
      >
        <div className="flex justify-end pb-3">
          <button
            type="button"
            onClick={close}
            aria-label="Close the film"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-full bg-white/15 text-white transition-colors duration-200 hover:bg-white/30"
          >
            <X size={20} />
          </button>
        </div>
        <div className="aspect-video overflow-hidden rounded-2xl bg-black">
          {open && (
            <iframe
              className="h-full w-full border-0"
              src={`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
        </div>
      </dialog>
    </>
  );
}

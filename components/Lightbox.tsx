"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { Icon } from "./Icon";

type Props = {
  photos: { src: string; alt: string }[];
  labels: { open: string; close: string; previous: string; next: string };
};

const control =
  "absolute grid size-12 place-items-center rounded-full bg-leaf-950/70 text-white transition-colors hover:bg-leaf-700";

export function Lightbox({ photos, labels }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  // null until opened, so full-size photos are never fetched up front.
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number) => {
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = () => dialog.current?.close();
  const step = (by: number) => setIndex((i) => (i === null ? i : (i + by + photos.length) % photos.length));
  const photo = index === null ? null : photos[index];

  return (
    <>
      <ul className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
        {photos.map(({ src, alt }, i) => (
          <li key={src} className={i === 0 ? "col-span-2 row-span-2" : ""}>
            <button
              type="button"
              onClick={() => open(i)}
              aria-label={`${labels.open}: ${alt}`}
              className="group relative block aspect-square w-full cursor-zoom-in overflow-hidden rounded-xl bg-leaf-200"
            >
              <Image
                src={src}
                alt={alt}
                fill
                sizes={
                  i === 0
                    ? "(min-width: 1152px) 540px, (min-width: 1024px) 48vw, 92vw"
                    : "(min-width: 1152px) 264px, (min-width: 1024px) 24vw, 46vw"
                }
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={photo?.alt}
        onClose={() => setIndex(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") step(-1);
          if (e.key === "ArrowRight") step(1);
        }}
        onTouchStart={(e) => {
          touchX.current = e.touches.length === 1 ? e.touches[0].clientX : null;
        }}
        onTouchEnd={(e) => {
          if (touchX.current === null) return;
          const moved = e.changedTouches[0].clientX - touchX.current;
          touchX.current = null;
          if (Math.abs(moved) > 50) step(moved > 0 ? -1 : 1);
        }}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-leaf-950 text-white"
      >
        {photo && (
          <figure className="flex h-full flex-col">
            <div className="relative min-h-0 flex-1" onClick={close}>
              <Image key={photo.src} src={photo.src} alt={photo.alt} fill loading="eager" sizes="100vw" className="object-contain" />
            </div>
            <figcaption aria-live="polite" className="px-5 py-4 text-center text-base">
              {photo.alt} <span className="ml-2 whitespace-nowrap text-leaf-200">{index! + 1} / {photos.length}</span>
            </figcaption>
          </figure>
        )}
        <button type="button" onClick={close} aria-label={labels.close} className={`${control} top-4 right-4`}>
          <Icon name="close" className="size-6" />
        </button>
        <button type="button" onClick={() => step(-1)} aria-label={labels.previous} className={`${control} top-1/2 left-3 -translate-y-1/2`}>
          <Icon name="previous" className="size-6" />
        </button>
        <button type="button" onClick={() => step(1)} aria-label={labels.next} className={`${control} top-1/2 right-3 -translate-y-1/2`}>
          <Icon name="next" className="size-6" />
        </button>
      </dialog>
    </>
  );
}

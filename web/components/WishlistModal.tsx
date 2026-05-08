"use client";

import { useMemo } from "react";
import Link from "next/link";
import { formatRub, PRODUCTS } from "@/lib/products";

type Props = {
  open: boolean;
  onClose: () => void;
  wishlistIds: string[];
  onRemoveWish: (id: string) => void;
};

export function WishlistModal({ open, onClose, wishlistIds, onRemoveWish }: Props) {
  const items = useMemo(() => {
    const set = new Set(wishlistIds);
    return PRODUCTS.filter((p) => set.has(p.id));
  }, [wishlistIds]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Закрыть избранное"
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="wishlist-title"
        className="fixed right-4 top-16 z-[61] flex max-h-[min(85vh,calc(100vh-6rem))] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border border-white/25 bg-white shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 bg-gradient-to-r from-pink-50 to-violet-50 px-4 py-3">
          <h2 id="wishlist-title" className="font-bold text-zinc-900">
            Избранное ({items.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-500 hover:bg-white"
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>
        <ul className="flex flex-1 flex-col gap-2 overflow-y-auto p-3">
          {items.length === 0 ? (
            <li className="py-10 text-center text-sm text-zinc-500">
              Пока пусто. Нажмите ♡ на карточке товара.
            </li>
          ) : (
            items.map((p) => (
              <li
                key={p.id}
                className="flex gap-3 rounded-xl border border-zinc-100 bg-zinc-50 p-3"
              >
                <span className="text-3xl">{p.emoji}</span>
                <div className="min-w-0 flex-1">
                  <Link
                    href={`/product/${p.id}`}
                    onClick={() => onClose()}
                    className="text-sm font-medium text-violet-800 hover:underline"
                  >
                    {p.name}
                  </Link>
                  <p className="text-xs text-zinc-500">{formatRub(p.price)}</p>
                  <button
                    type="button"
                    className="mt-2 text-xs text-red-600 hover:underline"
                    onClick={() => onRemoveWish(p.id)}
                  >
                    Удалить из избранного
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";
import { CATEGORY_LABELS, formatRub, type Product } from "@/lib/products";
import { MAX_COMPARE, useShop } from "@/context/ShopContext";

type Props = {
  product: Product;
};

export function ProductDetailClient({ product }: Props) {
  const {
    cart,
    addToCart,
    decFromCart,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
  } = useShop();
  const q = cart[product.id] ?? 0;
  const [hint, setHint] = useState<string | null>(null);

  return (
    <div className="shop-bg mx-auto flex min-h-screen max-w-3xl flex-col gap-8 px-4 py-10 text-zinc-900">
      <nav className="text-sm text-violet-100">
        <Link href="/" className="underline hover:text-white">
          ← К каталогу
        </Link>
      </nav>
      <article className="overflow-hidden rounded-3xl border border-white/20 bg-white shadow-xl">
        <div className="border-b bg-gradient-to-r from-violet-50 to-fuchsia-50 px-6 py-4">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
            {CATEGORY_LABELS[product.category]} · арт. {product.sku}
          </p>
          <div className="mt-2 flex flex-wrap items-start justify-between gap-3">
            <h1 className="text-balance text-2xl font-bold text-zinc-900 sm:text-3xl">
              {product.name}
            </h1>
            <div className="flex gap-2">
              <button
                type="button"
                aria-pressed={isWishlisted(product.id)}
                onClick={() => toggleWishlist(product.id)}
                className={`rounded-full border px-3 py-2 text-sm font-semibold transition ${
                  isWishlisted(product.id)
                    ? "border-red-400 bg-red-50 text-red-700"
                    : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50"
                }`}
              >
                {isWishlisted(product.id) ? "♥ В избранном" : "♡ В избранное"}
              </button>
              <button
                type="button"
                onClick={() => {
                  const res = toggleCompare(product.id);
                  if (res === "full") {
                    setHint(`В сравнении не более ${MAX_COMPARE} товаров`);
                    window.setTimeout(() => setHint(null), 2600);
                  } else setHint(null);
                }}
                className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-sm font-semibold hover:bg-zinc-50"
              >
                Сравнить
              </button>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6 p-6 sm:flex-row">
          <div className="flex flex-1 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-pink-100 text-[7rem] sm:aspect-square sm:max-w-sm">
            <span aria-hidden>{product.emoji}</span>
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-4">
            <p className="text-3xl font-bold text-violet-800">
              {formatRub(product.price)}
            </p>
            <p className="leading-relaxed text-zinc-700">{product.cardSummary}</p>
            <div>
              <h2 className="font-semibold text-zinc-900">Характеристики</h2>
              <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-zinc-600">
                {product.cardSpecs.map((line, i) => (
                  <li key={i}>{line}</li>
                ))}
              </ul>
            </div>
            <div className="mt-auto border-t border-zinc-100 pt-4">
              {hint && (
                <p className="mb-2 text-sm text-amber-700" role="status">
                  {hint}
                </p>
              )}
              {q === 0 ? (
                <button
                  type="button"
                  onClick={() => addToCart(product.id)}
                  className="w-full rounded-full bg-red-600 py-3 text-sm font-semibold text-white hover:bg-red-500"
                >
                  В корзину
                </button>
              ) : (
                <div className="flex max-w-[16rem] items-center justify-between rounded-full border border-green-500 bg-white px-1 py-1 ring-2 ring-green-500/25">
                  <button
                    type="button"
                    onClick={() => decFromCart(product.id)}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl hover:bg-zinc-100"
                    aria-label="Меньше"
                  >
                    −
                  </button>
                  <span className="text-lg font-bold tabular-nums">{q}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(product.id)}
                    className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl font-semibold text-green-700 hover:bg-green-50"
                    aria-label="Больше"
                  >
                    +
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}

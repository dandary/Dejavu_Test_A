"use client";

import { useMemo } from "react";
import Link from "next/link";
import { CATEGORY_LABELS, formatRub, PRODUCTS, type Product } from "@/lib/products";

type Props = {
  open: boolean;
  onClose: () => void;
  compareIds: string[];
  onRemove: (id: string) => void;
};

export function CompareModal({ open, onClose, compareIds, onRemove }: Props) {
  const products = useMemo(() => {
    return compareIds
      .slice(0, 4)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is Product => p != null);
  }, [compareIds]);

  if (!open) return null;

  return (
    <>
      <button
        type="button"
        aria-label="Закрыть сравнение"
        className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="compare-title"
        className="fixed left-1/2 top-1/2 z-[61] flex max-h-[90vh] w-[min(96vw,56rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
      >
        <div className="flex items-start justify-between border-b px-5 py-4">
          <h2 id="compare-title" className="text-lg font-bold text-zinc-900">
            Сравнение товаров ({products.length})
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-zinc-500 hover:bg-zinc-100"
            aria-label="Закрыть"
          >
            ✕
          </button>
        </div>
        <div className="overflow-auto p-4">
          {products.length === 0 ? (
            <p className="py-12 text-center text-sm text-zinc-500">
              Выберите до 3 товаров кнопкой «Сравнить» у карточки.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="min-w-full border-collapse text-left text-sm">
                <thead>
                  <tr>
                    <th className="border border-zinc-200 bg-zinc-50 px-3 py-2 font-semibold">
                      Поле
                    </th>
                    {products.map((p) => (
                      <th
                        key={p.id}
                        className="min-w-[10rem] border border-zinc-200 bg-violet-50 px-3 py-2 align-top font-semibold"
                      >
                        <div className="mb-2 text-3xl">{p.emoji}</div>
                        <Link
                          href={`/product/${p.id}`}
                          className="font-medium text-violet-800 underline-offset-2 hover:underline"
                        >
                          {p.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => onRemove(p.id)}
                          className="mt-2 block text-xs text-red-600 hover:underline"
                        >
                          Убрать
                        </button>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="text-zinc-700">
                  <tr>
                    <td className="border border-zinc-200 px-3 py-2 font-medium bg-zinc-50">
                      SKU
                    </td>
                    {products.map((p) => (
                      <td key={p.id} className="border border-zinc-200 px-3 py-2 font-mono text-xs">
                        {p.sku}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-zinc-200 px-3 py-2 font-medium bg-zinc-50">
                      Цена
                    </td>
                    {products.map((p) => (
                      <td key={p.id} className="border border-zinc-200 px-3 py-2 font-semibold">
                        {formatRub(p.price)}
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="border border-zinc-200 px-3 py-2 font-medium bg-zinc-50">
                      Категория
                    </td>
                    {products.map((p) => (
                      <td key={p.id} className="border border-zinc-200 px-3 py-2">
                        {CATEGORY_LABELS[p.category]}
                      </td>
                    ))}
                  </tr>
                  {[0, 1, 2].map((i) => (
                    <tr key={i}>
                      <td className="border border-zinc-200 px-3 py-2 font-medium bg-zinc-50">
                        Характеристика {i + 1}
                      </td>
                      {products.map((p) => (
                        <td key={p.id} className="border border-zinc-200 px-3 py-2 align-top">
                          {p.cardSpecs[i] ?? "—"}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

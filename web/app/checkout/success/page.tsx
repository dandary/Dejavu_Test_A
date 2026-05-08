"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SuccessContent() {
  const sp = useSearchParams();
  const order = sp.get("order") ?? "—";

  return (
    <div className="shop-bg flex min-h-screen flex-col items-center justify-center px-4 text-center text-white">
      <div className="max-w-md rounded-3xl border border-white/20 bg-black/35 p-10 shadow-xl backdrop-blur-md">
        <h1 className="text-2xl font-bold">Заказ принят</h1>
        <p className="mt-3 text-violet-100/90">
          Номер заказа (демо):{" "}
          <span className="font-mono font-semibold text-white">{order}</span>
        </p>
        <p className="mt-4 text-sm text-violet-200/80">
          Корзина очищена. Учебное оформление без реальной доставки.
        </p>
        <Link
          href="/"
          className="mt-8 inline-block rounded-full bg-white px-8 py-3 text-sm font-semibold text-violet-900 hover:bg-violet-100"
        >
          На главную
        </Link>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="shop-bg flex min-h-screen items-center justify-center text-white">
          Загрузка…
        </div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}

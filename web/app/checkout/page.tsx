"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { formatRub } from "@/lib/products";
import { useShop } from "@/context/ShopContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { cartLines, totalSum, totalCount, clearCart } = useShop();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          phone,
          email,
          address,
          cart: Object.fromEntries(cartLines.map((l) => [l.id, l.qty])),
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        orderId?: string;
      };
      if (!res.ok || !data.ok || !data.orderId) {
        setError("Проверьте поля формы и попробуйте снова.");
        setSubmitting(false);
        return;
      }
      clearCart();
      router.push(
        `/checkout/success?order=${encodeURIComponent(data.orderId)}`,
      );
    } catch {
      setError("Не удалось отправить заказ.");
      setSubmitting(false);
    }
  }

  if (totalCount === 0) {
    return (
      <div className="shop-bg mx-auto flex min-h-screen max-w-lg flex-col gap-6 px-4 py-16 text-white">
        <h1 className="text-2xl font-bold">Корзина пуста</h1>
        <Link
          href="/"
          className="w-fit rounded-full bg-white px-6 py-3 text-sm font-semibold text-violet-900"
        >
          В каталог
        </Link>
      </div>
    );
  }

  return (
    <div className="shop-bg min-h-screen px-4 py-10 text-zinc-900">
      <div className="mx-auto grid max-w-3xl gap-8 lg:grid-cols-2">
        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-4 rounded-3xl border border-white/20 bg-white/95 p-6 shadow-xl"
        >
          <h1 className="text-xl font-bold text-violet-950">Оформление заказа</h1>
          <p className="text-sm text-zinc-600">
            Демо-форма: ответ генерирует API‑маршрут Next.js, без оплаты.
          </p>
          <label className="block text-sm font-medium text-zinc-800">
            ФИО
            <input
              required
              minLength={3}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              autoComplete="name"
            />
          </label>
          <label className="block text-sm font-medium text-zinc-800">
            Телефон
            <input
              required
              inputMode="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+7…"
              className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              autoComplete="tel"
            />
          </label>
          <label className="block text-sm font-medium text-zinc-800">
            Email (необязательно)
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
              autoComplete="email"
            />
          </label>
          <label className="block text-sm font-medium text-zinc-800">
            Адрес или пункт выдачи
            <textarea
              required
              minLength={5}
              rows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="mt-1 w-full rounded-xl border border-zinc-300 px-3 py-2"
            />
          </label>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-violet-700 py-3 text-sm font-semibold text-white transition enabled:hover:bg-violet-600 disabled:opacity-50"
          >
            {submitting ? "Отправка…" : "Подтвердить заказ"}
          </button>
          <Link href="/" className="text-center text-sm font-medium text-violet-700 underline">
            Вернуться в каталог
          </Link>
        </form>

        <aside className="rounded-3xl border border-white/15 bg-black/25 p-6 text-white backdrop-blur-sm">
          <h2 className="text-lg font-semibold">Ваш заказ</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {cartLines.map((l) => (
              <li key={l.id} className="flex justify-between gap-2">
                <span>
                  {l.emoji} {l.name}{" "}
                  <span className="text-violet-200">× {l.qty}</span>
                </span>
                <span>{formatRub(l.lineSum)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-white/20 pt-4 text-lg font-bold">
            Итого: {formatRub(totalSum)}
          </div>
        </aside>
      </div>
    </div>
  );
}

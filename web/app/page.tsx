"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { CatalogFilter } from "@/lib/products";
import { CATEGORY_LABELS, PRODUCTS, formatRub } from "@/lib/products";
import { CompareModal } from "@/components/CompareModal";
import { WishlistModal } from "@/components/WishlistModal";
import { MAX_COMPARE, useShop } from "@/context/ShopContext";

type SortKey = "default" | "price-asc" | "price-desc" | "name";

export default function Home() {
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>("all");
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey>("default");
  const [cartOpen, setCartOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [wishOpen, setWishOpen] = useState(false);
  const [compareHint, setCompareHint] = useState<string | null>(null);

  const cartToggleRef = useRef<HTMLButtonElement>(null);
  const cartCloseRef = useRef<HTMLButtonElement>(null);
  const prevCartOpenRef = useRef(false);

  const shop = useShop();
  const {
    cart,
    addToCart,
    decFromCart,
    removeLine,
    toggleWishlist,
    isWishlisted,
    toggleCompare,
    removeCompare,
    totalCount,
    totalSum,
    cartLines,
    wishlistIds,
    compareIds,
  } = shop;

  const trimmedSearch = search.trim().toLowerCase();

  const baseFiltered = useMemo(() => {
    let list =
      catalogFilter === "all"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === catalogFilter);
    if (!trimmedSearch) return list;
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmedSearch) ||
        p.sku.toLowerCase().includes(trimmedSearch),
    );
  }, [catalogFilter, trimmedSearch]);

  const catalogProducts = useMemo(() => {
    const list = [...baseFiltered];
    switch (sortKey) {
      case "price-asc":
        list.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list.sort((a, b) => b.price - a.price);
        break;
      case "name":
        list.sort((a, b) => a.name.localeCompare(b.name, "ru"));
        break;
      default:
        break;
    }
    return list;
  }, [baseFiltered, sortKey]);

  const catalogHeading =
    catalogFilter === "all"
      ? "Каталог: все товары"
      : `Каталог: ${CATEGORY_LABELS[catalogFilter]}`;

  const catalogCategories: CatalogFilter[] = [
    "all",
    "clothing",
    "shoes",
    "bags",
  ];

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      setCompareOpen(false);
      setWishOpen(false);
      if (cartOpen) setCartOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen]);

  useEffect(() => {
    if (cartOpen) {
      const rafId = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cartCloseRef.current) cartCloseRef.current.focus();
          else {
            document
              .getElementById("cart-panel")
              ?.querySelector<HTMLElement>("button:not([disabled])")
              ?.focus();
          }
        });
      });
      return () => cancelAnimationFrame(rafId);
    }
    if (prevCartOpenRef.current && !cartOpen) {
      cartToggleRef.current?.focus({ preventScroll: true });
    }
    prevCartOpenRef.current = cartOpen;
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen && !wishOpen && !compareOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [cartOpen, wishOpen, compareOpen]);

  function onToggleCompare(pid: string) {
    const res = toggleCompare(pid);
    if (res === "full") {
      setCompareHint(`Не более ${MAX_COMPARE} товаров в сравнении`);
      window.setTimeout(() => setCompareHint(null), 2500);
    } else setCompareHint(null);
  }

  return (
    <div className="shop-bg relative flex min-h-screen flex-col text-zinc-900">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-violet-950/75 px-4 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2 font-semibold text-white">
            <span className="text-2xl" aria-hidden>
              ◆
            </span>
            <span>ВиолСтиль</span>
          </Link>

          <nav
            className="order-3 flex w-full flex-wrap items-center gap-3 text-sm font-medium text-violet-100 md:order-none md:flex-1 md:justify-center"
            aria-label="Каталог по категориям"
          >
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-white/15 bg-black/20 px-3 py-2 backdrop-blur-sm">
              <span className="shrink-0 text-xs font-semibold uppercase tracking-wide text-violet-200/90">
                Каталог
              </span>
              <span className="hidden h-4 w-px bg-white/20 sm:inline" aria-hidden />
              <div className="flex flex-wrap gap-2">
                {catalogCategories.map((key) => {
                  const label =
                    key === "all" ? "Все" : CATEGORY_LABELS[key];
                  const pressed = catalogFilter === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setCatalogFilter(key)}
                      aria-pressed={pressed}
                      className={`rounded-full px-3 py-1.5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60 ${
                        pressed
                          ? "bg-white/20 text-white shadow-inner"
                          : "text-violet-100/85 hover:bg-white/10 hover:text-white"
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>
            </div>
          </nav>

          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => setWishOpen(true)}
              className="relative rounded-full border border-pink-300/40 bg-black/25 px-3 py-2 text-sm font-medium text-white hover:bg-black/35"
              aria-expanded={wishOpen}
            >
              <span aria-hidden>♥</span> Избранное
              {wishlistIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-pink-600 text-[10px] font-bold leading-none">
                  {wishlistIds.length > 99 ? "99+" : wishlistIds.length}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setCompareOpen(true)}
              className="relative rounded-full border border-teal-300/40 bg-black/25 px-3 py-2 text-sm font-medium text-white hover:bg-black/35"
              aria-expanded={compareOpen}
            >
              ⚖ Сравнение
              {compareIds.length > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-teal-600 text-[10px] font-bold leading-none">
                  {compareIds.length}
                </span>
              )}
            </button>
            <button
              ref={cartToggleRef}
              type="button"
              onClick={() => setCartOpen(true)}
              aria-expanded={cartOpen}
              aria-controls="cart-panel"
              className="relative inline-flex items-center gap-2 rounded-full border border-red-400/50 bg-black/30 px-5 py-2.5 text-sm font-medium text-white shadow-md transition hover:bg-black/45 active:scale-[0.98]"
            >
              <span aria-hidden>🛒</span>
              Корзина
              {totalCount > 0 && (
                <span className="absolute -right-1 -top-1 flex size-5 items-center justify-center rounded-full bg-red-600 text-[11px] font-bold leading-none text-white">
                  {totalCount > 99 ? "99+" : totalCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      <CompareModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        compareIds={compareIds}
        onRemove={removeCompare}
      />
      <WishlistModal
        open={wishOpen}
        onClose={() => setWishOpen(false)}
        wishlistIds={wishlistIds}
        onRemoveWish={(id) => toggleWishlist(id)}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-10">
        <section className="rounded-3xl border border-white/15 bg-black/25 p-8 text-white shadow-xl backdrop-blur-sm">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Интернет-магазин одежды, обуви и сумок
          </h1>
          <p className="mt-3 max-w-2xl text-violet-100/90">
            Поиск по названию и артикулу · сохранённые корзина и избранное · страницы
            товаров с прямой ссылкой · сравнение до {MAX_COMPARE} моделей ·
            демо-оформление заказа.
          </p>
        </section>

        <section className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
          <div className="min-w-[12rem] flex-1">
            <label htmlFor="catalog-search" className="sr-only">
              Поиск
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Поиск по названию или SKU…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-2xl border border-white/20 bg-black/25 px-4 py-3 text-white placeholder:text-violet-200/70 focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
            />
          </div>
          <div>
            <label htmlFor="catalog-sort" className="mr-3 text-sm text-violet-100">
              Сортировка:
            </label>
            <select
              id="catalog-sort"
              value={sortKey}
              onChange={(e) => setSortKey(e.target.value as SortKey)}
              className="rounded-2xl border border-white/20 bg-black/30 px-3 py-3 text-sm text-white outline-none focus:ring-2 focus:ring-white/30"
            >
              <option value="default" className="text-zinc-900">
                по умолчанию
              </option>
              <option value="price-asc" className="text-zinc-900">
                цена ↑
              </option>
              <option value="price-desc" className="text-zinc-900">
                цена ↓
              </option>
              <option value="name" className="text-zinc-900">
                по названию
              </option>
            </select>
          </div>
        </section>

        {compareHint && (
          <p className="rounded-xl border border-amber-400/40 bg-amber-950/30 px-4 py-2 text-sm text-amber-100">
            {compareHint}
          </p>
        )}

        <section>
          <h2 className="mb-6 text-xl font-semibold text-white drop-shadow-sm">
            {catalogHeading}
          </h2>
          {catalogProducts.length === 0 ? (
            <p className="rounded-2xl border border-white/15 bg-black/20 p-8 text-center text-violet-100">
              Ничего не найдено — измените поиск или категорию.
            </p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {catalogProducts.map((p) => {
                const q = cart[p.id] ?? 0;
                return (
                  <li
                    key={p.id}
                    className="relative flex flex-col rounded-2xl border border-white/20 bg-white/95 p-5 shadow-lg"
                  >
                    <div className="absolute right-3 top-3 z-[1] flex gap-1">
                      <button
                        type="button"
                        aria-pressed={isWishlisted(p.id)}
                        onClick={() => toggleWishlist(p.id)}
                        className="rounded-full border border-white/80 bg-white/90 px-2 py-1 text-sm shadow hover:bg-white"
                        aria-label={
                          isWishlisted(p.id) ? "Убрать из избранного" : "В избранное"
                        }
                      >
                        {isWishlisted(p.id) ? "♥" : "♡"}
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleCompare(p.id)}
                        className={`rounded-full border px-2 py-1 text-sm shadow ${
                          compareIds.includes(p.id)
                            ? "border-teal-500 bg-teal-50 text-teal-800"
                            : "border-zinc-200 bg-white/90 hover:bg-white"
                        }`}
                        aria-label="В сравнение"
                      >
                        ⚖
                      </button>
                    </div>
                    <Link
                      href={`/product/${p.id}`}
                      className="group mb-4 flex aspect-[4/3] cursor-pointer items-center justify-center rounded-xl border-2 border-transparent bg-gradient-to-br from-violet-100 to-fuchsia-100 text-7xl transition hover:border-violet-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-violet-300/70"
                      aria-label={`Открыть товар ${p.name}`}
                    >
                      <span
                        aria-hidden
                        className="transition-transform group-hover:scale-110 group-active:scale-95"
                      >
                        {p.emoji}
                      </span>
                    </Link>
                    <Link
                      href={`/product/${p.id}`}
                      className="text-lg font-semibold text-zinc-900 hover:text-violet-800 hover:underline"
                    >
                      {p.name}
                    </Link>
                    <p className="mt-1 text-xl font-bold text-violet-800">
                      {formatRub(p.price)}
                    </p>
                    <p className="mt-1 font-mono text-xs text-zinc-500">{p.sku}</p>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {q === 0 ? (
                        <button
                          type="button"
                          onClick={() => addToCart(p.id)}
                          className="rounded-full bg-red-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-500 active:scale-[0.98]"
                        >
                          В корзину
                        </button>
                      ) : (
                        <div className="inline-flex items-center rounded-full border border-green-500 bg-white px-1 py-1 shadow-sm ring-2 ring-green-500/25">
                          <button
                            type="button"
                            onClick={() => decFromCart(p.id)}
                            className="flex size-9 shrink-0 items-center justify-center rounded-full text-lg font-medium transition hover:bg-zinc-100"
                            aria-label="Уменьшить количество"
                          >
                            −
                          </button>
                          <span className="min-w-[3ch] px-1 text-center text-sm font-bold tabular-nums text-zinc-900">
                            {q}
                          </span>
                          <button
                            type="button"
                            onClick={() => addToCart(p.id)}
                            className="flex size-9 shrink-0 items-center justify-center rounded-full text-lg font-medium text-green-700 transition hover:bg-green-50 active:bg-green-100"
                            aria-label="Увеличить количество"
                          >
                            +
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>

      <footer className="border-t border-white/10 bg-violet-950/80 px-4 py-6 text-center text-sm text-violet-200 backdrop-blur-sm">
        © {new Date().getFullYear()} ВиолСтиль — учебный интерфейс магазина
      </footer>

      {cartOpen && (
        <>
          <button
            type="button"
            aria-label="Закрыть корзину"
            className="fixed inset-0 z-40 bg-black/45 backdrop-blur-[2px] transition-opacity"
            onClick={() => setCartOpen(false)}
          />
          <aside
            id="cart-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            className="fixed bottom-4 right-4 z-50 flex max-h-[min(85vh,calc(100vh-2rem))] w-[min(100vw-2rem,22rem)] flex-col overflow-hidden rounded-2xl border border-white/20 bg-white shadow-2xl sm:bottom-6 sm:right-6 sm:w-96"
          >
            <div className="flex items-center justify-between border-b border-zinc-200 bg-violet-50 px-4 py-3">
              <h2 id="cart-title" className="text-lg font-semibold text-violet-950">
                Корзина
              </h2>
              <button
                ref={cartCloseRef}
                type="button"
                onClick={() => setCartOpen(false)}
                className="rounded-full p-2 text-zinc-500 transition hover:bg-violet-100 hover:text-violet-900"
                aria-label="Закрыть"
              >
                ✕
              </button>
            </div>

            <div className="flex flex-1 flex-col overflow-y-auto px-3 py-3">
              {cartLines.length === 0 ? (
                <p className="px-2 py-8 text-center text-sm text-zinc-500">
                  Пока пусто — добавьте товары из каталога.
                </p>
              ) : (
                <ul className="flex flex-col gap-3">
                  {cartLines.map((line) => (
                    <li
                      key={line.id}
                      className="flex gap-3 rounded-xl border border-zinc-100 bg-zinc-50/80 p-3"
                    >
                      <Link
                        href={`/product/${line.id}`}
                        className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white text-2xl shadow-sm hover:ring-2 hover:ring-violet-300"
                        aria-hidden
                      >
                        {line.emoji}
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link
                          href={`/product/${line.id}`}
                          className="text-sm font-medium leading-snug text-zinc-900 hover:text-violet-800 hover:underline"
                        >
                          {line.name}
                        </Link>
                        <p className="mt-0.5 text-xs text-zinc-500">
                          {formatRub(line.price)} × {line.qty}
                        </p>
                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white">
                            <button
                              type="button"
                              onClick={() => decFromCart(line.id)}
                              className="px-2.5 py-1 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                              aria-label="Уменьшить количество"
                            >
                              −
                            </button>
                            <span className="min-w-[1.5rem] text-center text-sm font-semibold">
                              {line.qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => addToCart(line.id)}
                              className="px-2.5 py-1 text-sm font-medium text-zinc-700 hover:bg-zinc-100"
                              aria-label="Увеличить количество"
                            >
                              +
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeLine(line.id)}
                            className="text-xs font-medium text-red-600 underline-offset-2 hover:underline"
                          >
                            Удалить
                          </button>
                        </div>
                      </div>
                      <p className="shrink-0 text-sm font-semibold text-violet-800">
                        {formatRub(line.lineSum)}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="border-t border-zinc-200 bg-white px-4 py-4">
              <div className="mb-3 flex items-center justify-between text-sm text-zinc-600">
                <span>Товаров: {totalCount}</span>
                <span className="text-base font-bold text-violet-950">
                  {formatRub(totalSum)}
                </span>
              </div>
              {totalCount > 0 ? (
                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="flex w-full items-center justify-center rounded-full bg-violet-700 py-3 text-sm font-semibold text-white transition hover:bg-violet-600 active:scale-[0.99]"
                >
                  Оформить заказ
                </Link>
              ) : (
                <button
                  type="button"
                  disabled
                  className="w-full cursor-not-allowed rounded-full bg-violet-700 py-3 text-sm font-semibold text-white opacity-40"
                >
                  Оформить заказ
                </button>
              )}
            </div>
          </aside>
        </>
      )}
    </div>
  );
}

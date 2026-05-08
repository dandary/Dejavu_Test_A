"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type ProductCategory = "clothing" | "shoes" | "bags";

type CatalogFilter = "all" | ProductCategory;

type Product = {
  id: string;
  name: string;
  price: number;
  emoji: string;
  category: ProductCategory;
  sku: string;
  cardSummary: string;
  cardSpecs: string[];
};

const CATEGORY_LABELS: Record<ProductCategory, string> = {
  clothing: "Одежда",
  shoes: "Обувь",
  bags: "Сумки",
};

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Платье миди со складками",
    price: 6490,
    emoji: "👗",
    category: "clothing",
    sku: "VST-DRV-2401",
    cardSummary:
      "Тестовая карточка: модель для повседневного гардероба, складки добавляют объём по линии талии.",
    cardSpecs: [
      "Состав: 68% вискоза, 29% полиэстер, 3% эластан (тест)",
      "Рост модели на фото: 172 см — изображение-символ",
      "Уход: деликатная стирка 30 °C (тест)",
    ],
  },
  {
    id: "2",
    name: "Джинсы slim fit",
    price: 3990,
    emoji: "👖",
    category: "clothing",
    sku: "VST-JNS-8820",
    cardSummary:
      "Тестовая карточка: джинсы зауженного кроя средней посадки, под базовые топы.",
    cardSpecs: [
      "Состав: 98% хлопок, 2% эластан (тест)",
      "Размеры: 26–36 (демо)",
      "5 карманов, металлическая молния (тест)",
    ],
  },
  {
    id: "3",
    name: "Пальто демисезонное оверсайз",
    price: 12990,
    emoji: "🧥",
    category: "clothing",
    sku: "VST-COT-1192",
    cardSummary:
      "Тестовая карточка: оверсайз на межсезонье с широкими лацканами.",
    cardSpecs: [
      "Подкладка: полиэстер (тест)",
      "Температурный ориентир: +10…+18 °C (демо)",
      "Скрытые боковые карманы (тест)",
    ],
  },
  {
    id: "4",
    name: "Свитер из мериносовой шерсти",
    price: 5790,
    emoji: "👕",
    category: "clothing",
    sku: "VST-SWT-7741",
    cardSummary:
      "Тестовая карточка: свитер с круглым вырезом для многослойных образов.",
    cardSpecs: [
      "Состав: 100% шерсть мериноса (демо)",
      "Размер: обычный (тест)",
      "Стирка: щадящий режим (тест)",
    ],
  },
  {
    id: "5",
    name: "Блузка шифоновая офис",
    price: 4290,
    emoji: "👚",
    category: "clothing",
    sku: "VST-BLZ-4410",
    cardSummary:
      "Тестовая карточка: лёгкая блузка с потайной застёжкой пуговицами.",
    cardSpecs: [
      "Состав: 100% полиэстер под шифон (тест)",
      "Длина рукава: длинный (демо)",
      "Глажка на средней температуре (тест)",
    ],
  },
  {
    id: "6",
    name: "Юбка карандаш шерсть",
    price: 5190,
    emoji: "👗",
    category: "clothing",
    sku: "VST-SKT-6631",
    cardSummary:
      "Тестовая карточка: юбка до колена с разрезом сзади.",
    cardSpecs: [
      "Состав: 60% шерсть, 38% полиэстер, 2% эластан (тест)",
      "Посадка: средняя талия (демо)",
      "Потайная молния сбоку (тест)",
    ],
  },
  {
    id: "7",
    name: "Рубашка лён оверсайз",
    price: 4890,
    emoji: "👔",
    category: "clothing",
    sku: "VST-SHR-7712",
    cardSummary:
      "Тестовая карточка: рубашка с накладным карманом и манжетами на пуговице.",
    cardSpecs: [
      "Состав: 55% лён, 45% хлопок (тест)",
      "Крой: оверсайз (демо)",
      "Стирка: до 40 °C, отжим слабый (тест)",
    ],
  },
  {
    id: "8",
    name: "Худи с капюшоном утеплённое",
    price: 5990,
    emoji: "🧥",
    category: "clothing",
    sku: "VST-HOD-8823",
    cardSummary:
      "Тестовая карточка: худи на флисе с карманом «кенгуру».",
    cardSpecs: [
      "Состав: 80% хлопок, 20% полиэстер (тест)",
      "Капюшон на шнурке (демо)",
      "Манжеты и низ в рубчик (тест)",
    ],
  },
  {
    id: "9",
    name: "Легинсы спорт высокая талия",
    price: 2490,
    emoji: "👖",
    category: "clothing",
    sku: "VST-LGN-9924",
    cardSummary:
      "Тестовая карточка: легинсы для тренировок с компрессией лёгкой степени.",
    cardSpecs: [
      "Состав: 75% полиамид, 25% эластан (тест)",
      "Пояс: широкий (демо)",
      "Длина: 7/8 и полная (идея для демо-каталога)",
    ],
  },
  {
    id: "10",
    name: "Жилет стёганый без рукавов",
    price: 5490,
    emoji: "🦺",
    category: "clothing",
    sku: "VST-VST-1105",
    cardSummary:
      "Тестовая карточка: облегчённый стёганный жилет для слоя под пальто.",
    cardSpecs: [
      "Наполнитель: синтепон 120 г (тест)",
      "Верх: полиамид Ripstop (демо)",
      "Карманы открытые боковые (тест)",
    ],
  },
  {
    id: "11",
    name: "Кроссовки на платформе",
    price: 8490,
    emoji: "👟",
    category: "shoes",
    sku: "VST-SNK-5520",
    cardSummary:
      "Тестовая карточка: кроссовки с массивной подошвой для города.",
    cardSpecs: [
      "Подошва: литой EVA ~4 см (тест)",
      "Верх: текстиль + иск. кожа (демо)",
      "Размеры: EU 36–42 (тест)",
    ],
  },
  {
    id: "12",
    name: "Ботильоны кожаные",
    price: 9990,
    emoji: "👢",
    category: "shoes",
    sku: "VST-BTL-6612",
    cardSummary:
      "Тестовая карточка: ботильоны с молнией сбоку и устойчивым каблуком.",
    cardSpecs: [
      "Верх: натуральная кожа (тест)",
      "Подкладка: текстиль (демо)",
      "Каблук ~6 см (тест)",
    ],
  },
  {
    id: "13",
    name: "Лоферы кожаные классические",
    price: 7690,
    emoji: "👞",
    category: "shoes",
    sku: "VST-LMR-7733",
    cardSummary:
      "Тестовая карточка: без шнуровки, кожаная перемычка, гибкая подошва.",
    cardSpecs: [
      "Верх и подклад: кожа/текстиль (тест)",
      "Подошва: резина с протектором (демо)",
      "Полнота средняя (тест)",
    ],
  },
  {
    id: "14",
    name: "Балетки замшевые",
    price: 4590,
    emoji: "🥿",
    category: "shoes",
    sku: "VST-BLT-8844",
    cardSummary:
      "Тестовая карточка: плоская пара с мягким задником против натирания.",
    cardSpecs: [
      "Материал верха: замша (тест)",
      "Стелька: кожа (демо)",
      "Размерный ряд: 35–41 (тест)",
    ],
  },
  {
    id: "15",
    name: "Туфли-лодочки на шпильке",
    price: 6890,
    emoji: "👠",
    category: "shoes",
    sku: "VST-PMP-9955",
    cardSummary:
      "Тестовая карточка: вечерние туфли с острым мысом.",
    cardSpecs: [
      "Высота каблука ~9 см (тест)",
      "Внутренняя отделка: иск. кожа (демо)",
      "Рекомендация: полка для хранения (тест)",
    ],
  },
  {
    id: "16",
    name: "Шлёпанцы пляжные",
    price: 1290,
    emoji: "🩴",
    category: "shoes",
    sku: "VST-FLP-1026",
    cardSummary:
      "Тестовая карточка: лёгкие шлёпанцы с рельефной подошвой.",
    cardSpecs: [
      "Верх: EVA (тест)",
      "Подошва противоскользящая (демо)",
      "Унисекс демо-артикул (тест)",
    ],
  },
  {
    id: "17",
    name: "Ботинки челси замша",
    price: 11290,
    emoji: "👢",
    category: "shoes",
    sku: "VST-CHL-2037",
    cardSummary:
      "Тестовая карточка: эластичные вставки по бокам, низкий каблук.",
    cardSpecs: [
      "Верх: замша (тест)",
      "Уход: спрей-пропитка (демо)",
      "Высота голенища средняя (тест)",
    ],
  },
  {
    id: "18",
    name: "Кеды классические текстиль",
    price: 3490,
    emoji: "👟",
    category: "shoes",
    sku: "VST-SNP-3048",
    cardSummary:
      "Тестовая карточка: низкие кеды с усиленным носком.",
    cardSpecs: [
      "Верх: плотный хлопок (тест)",
      "Шнуровка: плоские шнурки (демо)",
      "Стелька съёмная (тест)",
    ],
  },
  {
    id: "19",
    name: "Сандали на платформе",
    price: 5290,
    emoji: "👡",
    category: "shoes",
    sku: "VST-SND-4159",
    cardSummary:
      "Тестовая карточка: широкие ремешки и устойчивая тракторная подошва.",
    cardSpecs: [
      "Платформа ~5 см (тест)",
      "Фурнитура металл (демо)",
      "Регулировка пряжками (тест)",
    ],
  },
  {
    id: "20",
    name: "Тапочки домашние мех",
    price: 1990,
    emoji: "🥿",
    category: "shoes",
    sku: "VST-SLP-5260",
    cardSummary:
      "Тестовая карточка: мягкая стелька, закрытый мыс.",
    cardSpecs: [
      "Мех: искусственный (тест)",
      "Подошва: лёгкая ПВХ (демо)",
      "Размеры: 36–45 (тест)",
    ],
  },
  {
    id: "21",
    name: "Сумка тоут средняя",
    price: 7290,
    emoji: "👜",
    category: "bags",
    sku: "VST-TTE-9033",
    cardSummary:
      "Тестовая карточка: тоут с жёсткими ручками и магнитной застёжкой.",
    cardSpecs: [
      "Габариты: 32 × 26 × 12 см (демо)",
      "Планшет до 13\" (тест)",
      "Фурнитура бронза (тест)",
    ],
  },
  {
    id: "22",
    name: "Рюкзак городской кожаный",
    price: 8950,
    emoji: "🎒",
    category: "bags",
    sku: "VST-RKS-7744",
    cardSummary:
      "Тестовая карточка: отделение для ноутбука и усиленная спинка.",
    cardSpecs: [
      "Ноутбук до 15,6\" (тест)",
      "Материал: кожа (демо)",
      "Регулируемые лямки (тест)",
    ],
  },
  {
    id: "23",
    name: "Клатч цепочка",
    price: 4590,
    emoji: "👛",
    category: "bags",
    sku: "VST-CLC-5510",
    cardSummary:
      "Тестовая карточка: вечерний клатч со съёмной цепочкой.",
    cardSpecs: [
      "Цепь 115 см (демо)",
      "Смартфон до 17 см (тест)",
      "Карман на молнии внутри (тест)",
    ],
  },
  {
    id: "24",
    name: "Поясная сумка бананка",
    price: 3190,
    emoji: "👝",
    category: "bags",
    sku: "VST-BLT-6371",
    cardSummary:
      "Тестовая карточка: носится на поясе или через плечо.",
    cardSpecs: [
      "Ремень регулируемый (тест)",
      "Нейлон + молнии YKK (демо)",
      "Объём ~2 л (тест)",
    ],
  },
  {
    id: "25",
    name: "Сумка деловая с ручками",
    price: 9490,
    emoji: "💼",
    category: "bags",
    sku: "VST-BRF-7482",
    cardSummary:
      "Тестовая карточка: жёсткий каркас, отдел для документов А4.",
    cardSpecs: [
      "Материал: экокожа (тест)",
      "Плечевой ремень съёмный (демо)",
      "Замок молния по периметру (тест)",
    ],
  },
  {
    id: "26",
    name: "Шоппер холщовый",
    price: 1890,
    emoji: "👜",
    category: "bags",
    sku: "VST-SHP-8593",
    cardSummary:
      "Тестовая карточка: лёгкий шоппер для покупок и пляжа.",
    cardSpecs: [
      "Хлопок плотный (тест)",
      "Длинные ручки (демо)",
      "Внутренний карман без молнии (тест)",
    ],
  },
  {
    id: "27",
    name: "Мини-сумка кросс-боди",
    price: 3790,
    emoji: "👝",
    category: "bags",
    sku: "VST-CRS-9604",
    cardSummary:
      "Тестовая карточка: компактная модель на длинном ремне.",
    cardSpecs: [
      "Ремень 120 см (демо)",
      "Клапан на магните (тест)",
      "Телефон + кошелёк (тест)",
    ],
  },
  {
    id: "28",
    name: "Рюкзак спортивный сетка",
    price: 4290,
    emoji: "🎒",
    category: "bags",
    sku: "VST-SPT-0715",
    cardSummary:
      "Тестовая карточка: вентилируемая спинка и боковые сетки для бутылки.",
    cardSpecs: [
      "Объём ~25 л (тест)",
      "Отдел для обуви (демо)",
      "Светоотражающие вставки (тест)",
    ],
  },
  {
    id: "29",
    name: "Сумка шоппер кожа мини",
    price: 6690,
    emoji: "👜",
    category: "bags",
    sku: "VST-MTT-1826",
    cardSummary:
      "Тестовая карточка: мини-тоут с одним отделением.",
    cardSpecs: [
      "Натуральная кожа (тест)",
      "Магнитный клапан (демо)",
      "Ручки средней длины (тест)",
    ],
  },
  {
    id: "30",
    name: "Чемодан мини ручная кладь",
    price: 11990,
    emoji: "🧳",
    category: "bags",
    sku: "VST-LUG-2937",
    cardSummary:
      "Тестовая карточка: жёсткий корпус, кодовый замок (демо).",
    cardSpecs: [
      "Габариты под low-cost (тест — уточняйте у авиакомпании)",
      "Колёса 4 шт, поворотные (демо)",
      "Ручка телескопическая (тест)",
    ],
  },
];

function formatRub(n: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "RUB",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function Home() {
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilter>("all");
  const [detailProductId, setDetailProductId] = useState<string | null>(null);

  const cartToggleRef = useRef<HTMLButtonElement>(null);
  const cartCloseRef = useRef<HTMLButtonElement>(null);
  const cartFocusBeforeOpenRef = useRef<HTMLElement | null>(null);
  const prevCartOpenRef = useRef(false);

  const detailProduct = useMemo(
    () => PRODUCTS.find((p) => p.id === detailProductId) ?? null,
    [detailProductId]
  );

  const totalCount = useMemo(
    () => Object.values(cart).reduce((a, b) => a + b, 0),
    [cart]
  );

  const totalSum = useMemo(() => {
    return PRODUCTS.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);
  }, [cart]);

  const cartLines = useMemo(() => {
    return PRODUCTS.filter((p) => (cart[p.id] ?? 0) > 0).map((p) => ({
      ...p,
      qty: cart[p.id],
      lineSum: cart[p.id] * p.price,
    }));
  }, [cart]);

  const filteredProducts = useMemo(() => {
    if (catalogFilter === "all") return PRODUCTS;
    return PRODUCTS.filter((p) => p.category === catalogFilter);
  }, [catalogFilter]);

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
      if (detailProductId !== null) {
        setDetailProductId(null);
        return;
      }
      if (cartOpen) setCartOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cartOpen, detailProductId]);

  useEffect(() => {
    if (cartOpen) {
      cartFocusBeforeOpenRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      const rafId = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          if (cartCloseRef.current) {
            cartCloseRef.current.focus();
            return;
          }
          const panel = document.getElementById("cart-panel");
          const first = panel?.querySelector<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
          );
          first?.focus();
        });
      });
      return () => window.cancelAnimationFrame(rafId);
    }

    if (prevCartOpenRef.current && !cartOpen) {
      cartToggleRef.current?.focus({ preventScroll: true });
    }
    prevCartOpenRef.current = cartOpen;
  }, [cartOpen]);

  useEffect(() => {
    if (!cartOpen && detailProductId === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [cartOpen, detailProductId]);

  function addToCart(id: string) {
    setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  }

  function decFromCart(id: string) {
    setCart((c) => {
      const next = { ...c };
      const q = next[id] ?? 0;
      if (q <= 1) delete next[id];
      else next[id] = q - 1;
      return next;
    });
  }

  function removeLine(id: string) {
    setCart((c) => {
      const next = { ...c };
      delete next[id];
      return next;
    });
  }

  return (
    <div className="shop-bg relative flex min-h-screen flex-col text-zinc-900">
      <header className="sticky top-0 z-10 border-b border-white/10 bg-violet-950/75 px-4 py-4 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 font-semibold text-white">
            <span className="text-2xl" aria-hidden>
              ◆
            </span>
            <span>ВиолСтиль</span>
          </div>
          <nav
            className="flex flex-wrap items-center gap-3 text-sm font-medium text-violet-100"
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
      </header>

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-10 px-4 py-10">
        <section className="rounded-3xl border border-white/15 bg-black/25 p-8 text-white shadow-xl backdrop-blur-sm">
          <h1 className="text-balance text-3xl font-bold tracking-tight sm:text-4xl">
            Интернет-магазин одежды, обуви и сумок
          </h1>
          <p className="mt-3 max-w-2xl text-violet-100/90">
            Новые коллекции · размеры XS–XL · доставка и примерка в шоуруме
          </p>
        </section>

        <section>
          <h2 className="mb-6 text-xl font-semibold text-white drop-shadow-sm">
            {catalogHeading}
          </h2>
          {filteredProducts.length === 0 ? (
            <p className="rounded-2xl border border-white/15 bg-black/20 p-8 text-center text-violet-100">
              В этой категории пока нет товаров.
            </p>
          ) : (
            <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((p) => {
                const q = cart[p.id] ?? 0;
                return (
                  <li
                    key={p.id}
                    className="flex flex-col rounded-2xl border border-white/20 bg-white/95 p-5 shadow-lg"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailProductId(p.id)}
                      aria-label={`Открыть карточку: ${p.name}`}
                      className="group mb-4 flex w-full cursor-pointer aspect-[4/3] items-center justify-center rounded-xl border-2 border-transparent bg-gradient-to-br from-violet-100 to-fuchsia-100 text-7xl transition hover:border-violet-400 focus:outline-none focus-visible:border-violet-600 focus-visible:ring-4 focus-visible:ring-violet-300/70"
                    >
                      <span
                        aria-hidden
                        className="transition-transform group-hover:scale-110 group-active:scale-95"
                      >
                        {p.emoji}
                      </span>
                    </button>
                    <h3 className="text-lg font-semibold">{p.name}</h3>
                    <p className="mt-1 text-xl font-bold text-violet-800">
                      {formatRub(p.price)}
                    </p>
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
                        <div
                          className="inline-flex items-center rounded-full border border-green-500 bg-white px-1 py-1 shadow-sm ring-2 ring-green-500/25"
                        >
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

      {detailProduct && (
        <>
          <button
            type="button"
            aria-label="Закрыть карточку товара"
            className="fixed inset-0 z-[56] bg-black/50 backdrop-blur-[3px]"
            onClick={() => setDetailProductId(null)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-card-title"
            className="fixed left-1/2 top-[50%] z-[58] flex max-h-[min(90vh,40rem)] w-[min(calc(100vw-2rem),28rem)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-3xl border border-white/25 bg-white shadow-2xl"
          >
            <div className="flex shrink-0 items-start justify-between gap-3 border-b border-zinc-200 bg-gradient-to-r from-violet-50 to-fuchsia-50 px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                  Тестовая карточка · {CATEGORY_LABELS[detailProduct.category]}
                </p>
                <h2 id="product-card-title" className="mt-1 text-xl font-bold text-zinc-900">
                  {detailProduct.name}
                </h2>
                <p className="mt-1 font-mono text-xs text-zinc-500">{detailProduct.sku}</p>
              </div>
              <button
                type="button"
                onClick={() => setDetailProductId(null)}
                className="shrink-0 rounded-full p-2 text-zinc-500 hover:bg-white hover:text-zinc-800"
                aria-label="Закрыть"
              >
                ✕
              </button>
            </div>
            <div className="flex flex-1 flex-col gap-4 overflow-y-auto px-5 py-4">
              <div className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-violet-100 to-pink-100 text-9xl shadow-inner">
                <span aria-hidden>{detailProduct.emoji}</span>
              </div>
              <p className="text-lg font-bold text-violet-800">{formatRub(detailProduct.price)}</p>
              <p className="text-sm leading-relaxed text-zinc-700">{detailProduct.cardSummary}</p>
              <div>
                <h3 className="text-sm font-semibold text-zinc-900">Тестовые характеристики</h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-zinc-600">
                  {detailProduct.cardSpecs.map((line, i) => (
                    <li key={`${detailProduct.id}-${i}`}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-3 border-t border-zinc-200 bg-zinc-50 px-5 py-4">
              {(cart[detailProduct.id] ?? 0) === 0 ? (
                <button
                  type="button"
                  onClick={() => addToCart(detailProduct.id)}
                  className="w-full rounded-full bg-red-600 py-3 text-sm font-semibold text-white transition hover:bg-red-500 active:scale-[0.98]"
                >
                  В корзину
                </button>
              ) : (
                <>
                  <p className="text-xs font-medium text-zinc-500">Количество в корзине</p>
                  <div className="flex w-full max-w-[16rem] items-center justify-between rounded-full border border-green-500 bg-white px-1 py-1 shadow-sm ring-2 ring-green-500/25">
                    <button
                      type="button"
                      onClick={() => decFromCart(detailProduct.id)}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl font-medium transition hover:bg-zinc-100"
                      aria-label="Уменьшить количество"
                    >
                      −
                    </button>
                    <span className="min-w-[3ch] text-center text-lg font-bold tabular-nums text-zinc-900">
                      {cart[detailProduct.id] ?? 0}
                    </span>
                    <button
                      type="button"
                      onClick={() => addToCart(detailProduct.id)}
                      className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl font-semibold text-green-700 transition hover:bg-green-50 active:bg-green-100"
                      aria-label="Увеличить количество"
                    >
                      +
                    </button>
                  </div>
                </>
              )}
              <button
                type="button"
                onClick={() => setDetailProductId(null)}
                className="w-fit rounded-full border border-zinc-300 bg-white px-6 py-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-100"
              >
                Закрыть
              </button>
            </div>
          </div>
        </>
      )}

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
                      <span
                        className="flex size-12 shrink-0 items-center justify-center rounded-lg bg-white text-2xl shadow-sm"
                        aria-hidden
                      >
                        {line.emoji}
                      </span>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-medium leading-snug text-zinc-900">
                          {line.name}
                        </p>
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
              <button
                type="button"
                disabled={totalCount === 0}
                className="w-full rounded-full bg-violet-700 py-3 text-sm font-semibold text-white transition enabled:hover:bg-violet-600 enabled:active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Оформить заказ
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}

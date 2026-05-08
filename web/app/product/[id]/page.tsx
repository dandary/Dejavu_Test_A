import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORY_LABELS, PRODUCTS, formatRub, getProduct } from "@/lib/products";
import { ProductDetailClient } from "./ProductDetailClient";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getProduct(id);
  if (!p) return { title: "Товар не найден · ВиолСтиль" };
  return {
    title: `${p.name} · ВиолСтиль`,
    description: `${formatRub(p.price)} · ${CATEGORY_LABELS[p.category]} · ${p.sku}`,
    openGraph: {
      title: `${p.name} · ВиолСтиль`,
      description: p.cardSummary.slice(0, 160),
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org/",
    "@type": "Product",
    name: product.name,
    sku: product.sku,
    description: product.cardSummary,
    offers: {
      "@type": "Offer",
      priceCurrency: "RUB",
      price: product.price,
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <nav className="bg-violet-950/85 px-4 py-3 text-center text-sm text-white">
        <Link href="/" className="underline underline-offset-2 hover:text-violet-200">
          Перейти в каталог
        </Link>
      </nav>
      <ProductDetailClient product={product} />
    </>
  );
}

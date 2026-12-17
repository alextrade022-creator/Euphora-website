import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductView } from "@/components/product/ProductView";
import { PRODUCTS, getProduct, productImage, relatedProducts } from "@/lib/products";

// Every product page is prerendered at build time and served from Vercel's CDN.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: PageProps<"/products/[id]">): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  return {
    title: p.name,
    description: `${p.description} ${p.meta}. Anti-tarnish, waterproof 18K gold PVD.`,
    alternates: { canonical: `/products/${p.id}` },
    openGraph: { title: `${p.name} · Euphora`, images: [{ url: productImage(p.id), alt: p.name }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/products/[id]">) {
  const p = getProduct((await params).id);
  if (!p) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    sku: p.code,
    description: p.description,
    image: productImage(p.id),
    category: p.cat,
    brand: { "@type": "Brand", name: "Euphora" },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: p.price,
      availability: p.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <ProductView key={p.id} product={p} related={relatedProducts(p)} />
    </>
  );
}

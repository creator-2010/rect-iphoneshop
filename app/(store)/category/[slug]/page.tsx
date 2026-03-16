"use client"

import { use, useState, useMemo } from "react"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useLanguage } from "@/components/language-provider"
import { categories, getProductsByCategory } from "@/lib/data"
import type { Category } from "@/lib/data"

interface Props {
  params: Promise<{ slug: string }>
}

type SortOption = "featured" | "price-asc" | "price-desc" | "rating"

export default function CategoryPage({ params }: Props) {
  const { slug } = use(params)
  const category = categories.find((c) => c.slug === slug)
  if (!category) notFound()

  const { t } = useLanguage()
  const [sortBy, setSortBy] = useState<SortOption>("featured")

  const products = useMemo(() => {
    const list = getProductsByCategory(slug as Category)
    switch (sortBy) {
      case "price-asc": return [...list].sort((a, b) => a.price - b.price)
      case "price-desc": return [...list].sort((a, b) => b.price - a.price)
      case "rating": return [...list].sort((a, b) => b.rating - a.rating)
      default: return list
    }
  }, [slug, sortBy])

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> {t("products")}
      </Link>

      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-sm text-muted-foreground mb-1">Category</p>
          <h1 className="text-3xl font-bold tracking-tight">{category.label}</h1>
          <p className="text-muted-foreground mt-1">{category.description}</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">{products.length} products</span>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="h-9 w-40 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Best Rated</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Subcategory nav */}
      <div className="flex gap-2 mb-8 flex-wrap">
        {categories.map((c) => (
          <Link
            key={c.slug}
            href={`/category/${c.slug}`}
            className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
              c.slug === slug
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            }`}
          >
            {c.label}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}

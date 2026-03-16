"use client"

import { Suspense, useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { SlidersHorizontal, X } from "lucide-react"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { useLanguage } from "@/components/language-provider"
import { products, categories } from "@/lib/data"
import type { Category } from "@/lib/data"
import { cn } from "@/lib/utils"

type SortOption = "featured" | "price-asc" | "price-desc" | "rating" | "newest"

function ProductsContent() {
  const { t } = useLanguage()
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("search") || ""

  const [selectedCategory, setSelectedCategory] = useState<Category | "all">("all")
  const [sortBy, setSortBy] = useState<SortOption>("featured")
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 3500])
  const [showFilters, setShowFilters] = useState(false)

  const filtered = useMemo(() => {
    let list = [...products]
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }
    if (selectedCategory !== "all") {
      list = list.filter((p) => p.category === selectedCategory)
    }
    list = list.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1])
    switch (sortBy) {
      case "price-asc": list.sort((a, b) => a.price - b.price); break
      case "price-desc": list.sort((a, b) => b.price - a.price); break
      case "rating": list.sort((a, b) => b.rating - a.rating); break
      case "newest": list.sort((a, b) => parseInt(b.id) - parseInt(a.id)); break
    }
    return list
  }, [searchQuery, selectedCategory, sortBy, priceRange])

  const hasFilters = selectedCategory !== "all" || priceRange[0] > 0 || priceRange[1] < 3500

  const clearFilters = () => {
    setSelectedCategory("all")
    setPriceRange([0, 3500])
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Header */}
      <div className="mb-8">
        {searchQuery ? (
          <>
            <p className="text-sm text-muted-foreground mb-1">Search results for</p>
            <h1 className="text-3xl font-bold tracking-tight">"{searchQuery}"</h1>
            <p className="text-muted-foreground mt-2">{filtered.length} products found</p>
          </>
        ) : (
          <h1 className="text-3xl font-bold tracking-tight">{t("products")}</h1>
        )}
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <Button
            variant={showFilters ? "secondary" : "outline"}
            size="sm"
            className="gap-2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {t("filterBy")}
          </Button>

          {/* Category pills */}
          <button
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "text-sm px-3 py-1 rounded-full border transition-colors",
              selectedCategory === "all"
                ? "bg-foreground text-background border-foreground"
                : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
            )}
          >
            {t("allCategories")}
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setSelectedCategory(c.slug as Category)}
              className={cn(
                "text-sm px-3 py-1 rounded-full border transition-colors",
                selectedCategory === c.slug
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:border-foreground hover:text-foreground"
              )}
            >
              {c.label}
            </button>
          ))}

          {hasFilters && (
            <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground" onClick={clearFilters}>
              <X className="h-3 w-3" /> {t("clearFilters")}
            </Button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground hidden sm:block">{filtered.length} products</span>
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="h-9 w-40 text-sm">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
              <SelectItem value="rating">Best Rated</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Filter panel */}
      {showFilters && (
        <div className="mb-6 p-4 rounded-2xl border border-border bg-secondary/30">
          <div className="flex flex-col sm:flex-row gap-6">
            <div className="flex-1">
              <label className="text-sm font-medium mb-3 block">
                {t("priceRange")}: ${priceRange[0].toLocaleString()} — ${priceRange[1].toLocaleString()}
              </label>
              <Slider
                min={0}
                max={3500}
                step={50}
                value={priceRange}
                onValueChange={(v) => setPriceRange(v as [number, number])}
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-muted-foreground text-lg">No products found.</p>
          <Button variant="outline" className="mt-4" onClick={clearFilters}>Clear Filters</Button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  )
}

export default function ProductsPage() {
  return (
    <Suspense fallback={
      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="h-8 w-48 bg-secondary rounded animate-pulse mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="space-y-3">
              <div className="aspect-square rounded-2xl bg-secondary animate-pulse" />
              <div className="h-4 w-3/4 bg-secondary rounded animate-pulse" />
              <div className="h-4 w-1/2 bg-secondary rounded animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    }>
      <ProductsContent />
    </Suspense>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowRight, Laptop, Smartphone, Headphones, ShieldCheck, Truck, RefreshCw, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ProductCard } from "@/components/product-card"
import { useLanguage } from "@/components/language-provider"
import { products, categories } from "@/lib/data"
import { cn } from "@/lib/utils"

const CATEGORY_ICONS: Record<string, React.ElementType> = {
  Smartphone,
  Headphones,
  Laptop,
}

const featuredProducts = products.slice(0, 4)
const newArrivals = products.filter((p) => p.badge === "New").slice(0, 4)
const bestSellers = products.filter((p) => p.badge === "Best Seller" || p.badge === "Top Rated").slice(0, 4)

export default function HomePage() {
  const { t } = useLanguage()

  return (
    <div className="w-full">
      {/* Hero */}
      <section className="relative overflow-hidden bg-secondary/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                New arrivals now in stock
              </div>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-none text-balance">
                {t("heroTitle")}
              </h1>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-md">
                {t("heroSubtitle")}
              </p>
              <div className="flex flex-wrap gap-3">
                <Button size="lg" className="gap-2" asChild>
                  <Link href="/products">
                    {t("shopNow")} <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" asChild>
                  <Link href="/category/smartphones">
                    {t("exploreAll")}
                  </Link>
                </Button>
              </div>
              <div className="flex items-center gap-6 pt-2">
                <div className="text-center">
                  <div className="text-2xl font-bold">50K+</div>
                  <div className="text-xs text-muted-foreground">Happy Customers</div>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-bold flex items-center gap-1">4.9 <Star className="h-4 w-4 fill-amber-400 text-amber-400" /></div>
                  <div className="text-xs text-muted-foreground">Avg Rating</div>
                </div>
                <div className="h-8 w-px bg-border" />
                <div className="text-center">
                  <div className="text-2xl font-bold">200+</div>
                  <div className="text-xs text-muted-foreground">Products</div>
                </div>
              </div>
            </div>
            <div className="relative flex items-center justify-center">
              <div className="relative w-full max-w-sm aspect-square">
                <div className="absolute inset-0 rounded-3xl bg-foreground/5" />
                <Image
                  src="/images/iphone-15-pro.jpg"
                  alt="Featured smartphone"
                  fill
                  priority
                  className="object-cover rounded-3xl"
                  sizes="(max-width: 768px) 80vw, 40vw"
                />
              </div>
              {/* Floating cards */}
              <div className="absolute -bottom-4 -left-4 bg-background rounded-2xl shadow-lg border border-border p-3 hidden md:block">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-accent/10 flex items-center justify-center">
                    <Truck className="h-4 w-4 text-accent" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold">Free Shipping</div>
                    <div className="text-xs text-muted-foreground">Orders over $99</div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-4 -right-4 bg-background rounded-2xl shadow-lg border border-border p-3 hidden md:block">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-xl bg-amber-400/10 flex items-center justify-center">
                    <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold">Top Rated</div>
                    <div className="text-xs text-muted-foreground">4.9/5 stars</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{t("shopByCategory")}</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categories.map(({ slug, label, description, icon }) => {
            const Icon = CATEGORY_ICONS[icon]
            return (
              <Link
                key={slug}
                href={`/category/${slug}`}
                className="group relative overflow-hidden rounded-2xl bg-secondary/50 p-8 hover:bg-secondary transition-colors"
              >
                <div className="flex flex-col gap-4 h-40">
                  <div className="h-12 w-12 rounded-2xl bg-background flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{label}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                  </div>
                </div>
                <ArrowRight className="absolute bottom-6 right-6 h-5 w-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
              </Link>
            )
          })}
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-8">
          <h2 className="text-3xl font-bold tracking-tight">{t("featuredProducts")}</h2>
          <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
            {t("exploreAll")} <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {featuredProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Banner */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden rounded-3xl bg-foreground text-background px-8 py-12 md:py-16">
          <div className="relative z-10 max-w-lg">
            <p className="text-sm font-medium text-background/60 mb-2 uppercase tracking-widest">Limited Offer</p>
            <h2 className="text-4xl font-bold mb-4 text-balance">{t("specialOffers")}</h2>
            <p className="text-background/70 mb-6 leading-relaxed">
              Get up to 30% off on selected items. Shop the latest tech at unbeatable prices.
            </p>
            <Button variant="secondary" size="lg" className="gap-2" asChild>
              <Link href="/products">
                {t("shopNow")} <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="absolute -right-8 -top-8 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -right-4 -bottom-16 h-80 w-80 rounded-full bg-white/5" />
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-end justify-between mb-8">
            <h2 className="text-3xl font-bold tracking-tight">{t("newArrivals")}</h2>
            <Link href="/products" className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1 transition-colors">
              {t("exploreAll")} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>
      )}

      {/* Trust badges */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: Truck, title: "Free Shipping", desc: "On all orders over $99. Fast 2-day delivery available." },
            { icon: ShieldCheck, title: "2-Year Warranty", desc: "Full coverage on all products. We stand behind our quality." },
            { icon: RefreshCw, title: "Easy Returns", desc: "30-day hassle-free returns. No questions asked." },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-4 p-6 rounded-2xl bg-secondary/30">
              <div className="h-10 w-10 rounded-xl bg-background flex items-center justify-center shrink-0 shadow-sm">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

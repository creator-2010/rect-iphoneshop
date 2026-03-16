"use client"

import { use, useState } from "react"
import { notFound, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingBag, ArrowLeft, Check, Minus, Plus, Package } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { ProductCard } from "@/components/product-card"
import { useCart } from "@/components/cart-provider"
import { useLanguage } from "@/components/language-provider"
import { getProductById, products } from "@/lib/data"

interface Props {
  params: Promise<{ id: string }>
}

export default function ProductDetailPage({ params }: Props) {
  const { id } = use(params)
  const product = getProductById(id)
  if (!product) notFound()

  const { addToCart } = useCart()
  const { t } = useLanguage()
  const router = useRouter()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4)

  const handleAddToCart = () => {
    addToCart(product, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    addToCart(product, qty)
    router.push("/cart")
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      {/* Back */}
      <Link
        href="/products"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Products
      </Link>

      {/* Product */}
      <div className="grid md:grid-cols-2 gap-12 mb-20">
        {/* Image */}
        <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/40">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {product.badge && (
            <Badge className="absolute top-4 left-4 bg-foreground text-background">
              {product.badge}
            </Badge>
          )}
          {discount && (
            <Badge variant="destructive" className="absolute top-4 right-4">
              -{discount}%
            </Badge>
          )}
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground capitalize mb-2">{product.category.replace("-", " ")}</p>
            <h1 className="text-3xl font-bold tracking-tight mb-3">{product.name}</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map((s) => (
                  <Star
                    key={s}
                    className={`h-4 w-4 ${s <= Math.round(product.rating) ? "fill-amber-400 text-amber-400" : "text-muted"}`}
                  />
                ))}
              </div>
              <span className="font-semibold">{product.rating}</span>
              <span className="text-sm text-muted-foreground">({product.reviewCount.toLocaleString()} {t("reviews")})</span>
            </div>
          </div>

          <Separator />

          <div className="flex items-baseline gap-3">
            <span className="text-4xl font-bold">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-xl text-muted-foreground line-through">${product.originalPrice.toLocaleString()}</span>
            )}
            {discount && (
              <Badge variant="destructive" className="text-sm">Save {discount}%</Badge>
            )}
          </div>

          <p className="text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="flex items-center gap-2">
            <Package className="h-4 w-4 text-muted-foreground" />
            <span className={`text-sm font-medium ${product.stock > 0 ? "text-green-600 dark:text-green-400" : "text-destructive"}`}>
              {product.stock > 0 ? `${t("inStock")} (${product.stock} available)` : t("outOfStock")}
            </span>
          </div>

          <Separator />

          {/* Quantity + CTA */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium">{t("quantity")}</span>
              <div className="flex items-center gap-1 border border-border rounded-lg">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-r-none"
                  onClick={() => setQty(Math.max(1, qty - 1))}
                >
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="w-8 text-center text-sm font-medium">{qty}</span>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 rounded-l-none"
                  onClick={() => setQty(Math.min(product.stock, qty + 1))}
                >
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="flex-1 gap-2"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                variant={added ? "secondary" : "default"}
              >
                {added ? <><Check className="h-4 w-4" /> Added to Cart!</> : <><ShoppingBag className="h-4 w-4" /> {t("addToCart")}</>}
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1"
                onClick={handleBuyNow}
                disabled={product.stock === 0}
              >
                {t("buyNow")}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Specs */}
      <div className="mb-20">
        <h2 className="text-2xl font-bold mb-6">{t("specifications")}</h2>
        <div className="rounded-2xl border border-border overflow-hidden">
          {Object.entries(product.specs).map(([key, value], i) => (
            <div
              key={key}
              className={`flex items-center px-6 py-4 gap-4 ${i % 2 === 0 ? "bg-secondary/30" : "bg-background"}`}
            >
              <span className="text-sm font-medium text-muted-foreground w-36 shrink-0">{key}</span>
              <span className="text-sm">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <div>
          <h2 className="text-2xl font-bold mb-6">{t("relatedProducts")}</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      )}
    </div>
  )
}

"use client"

import Image from "next/image"
import Link from "next/link"
import { Star, ShoppingBag, Check } from "lucide-react"
import { useState } from "react"
import { useCart } from "@/components/cart-provider"
import { useLanguage } from "@/components/language-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { Product } from "@/lib/data"

interface ProductCardProps {
  product: Product
  className?: string
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart } = useCart()
  const { t } = useLanguage()
  const [added, setAdded] = useState(false)

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    addToCart(product)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : null

  return (
    <Link href={`/products/${product.id}`} className={cn("group block", className)}>
      <div className="relative overflow-hidden rounded-2xl bg-secondary/50 aspect-square mb-4">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
        />
        {product.badge && (
          <Badge className="absolute top-3 left-3 text-xs font-semibold bg-foreground text-background">
            {product.badge}
          </Badge>
        )}
        {discount && (
          <Badge variant="destructive" className="absolute top-3 right-3 text-xs font-semibold">
            -{discount}%
          </Badge>
        )}
        {product.stock <= 10 && product.stock > 0 && (
          <Badge variant="outline" className="absolute bottom-3 left-3 text-xs bg-background/80 backdrop-blur-sm">
            Only {product.stock} left
          </Badge>
        )}
      </div>
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-sm leading-tight group-hover:text-accent transition-colors line-clamp-2">
            {product.name}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          <span className="text-xs font-medium">{product.rating}</span>
          <span className="text-xs text-muted-foreground">({product.reviewCount.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-bold text-lg">${product.price.toLocaleString()}</span>
            {product.originalPrice && (
              <span className="text-sm text-muted-foreground line-through">
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant={added ? "secondary" : "default"}
            className="h-8 text-xs gap-1 shrink-0"
            onClick={handleAdd}
          >
            {added ? (
              <><Check className="h-3 w-3" /> Added</>
            ) : (
              <><ShoppingBag className="h-3 w-3" /> {t("addToCart")}</>
            )}
          </Button>
        </div>
      </div>
    </Link>
  )
}

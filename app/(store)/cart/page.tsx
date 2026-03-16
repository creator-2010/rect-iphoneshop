"use client"

import Image from "next/image"
import Link from "next/link"
import { Minus, Plus, Trash2, ArrowLeft, ShoppingBag, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { useCart } from "@/components/cart-provider"
import { useLanguage } from "@/components/language-provider"
import { useAuth } from "@/components/auth-provider"

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, total, itemCount } = useCart()
  const { t } = useLanguage()
  const { user } = useAuth()

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 text-center">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
        <h1 className="text-2xl font-bold mb-2">{t("emptyCart")}</h1>
        <p className="text-muted-foreground mb-8">Looks like you haven't added anything yet.</p>
        <Button asChild>
          <Link href="/products">Start Shopping</Link>
        </Button>
      </div>
    )
  }

  const shipping = total >= 99 ? 0 : 9.99
  const tax = total * 0.08
  const grandTotal = total + shipping + tax

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          {t("cart")} <span className="text-muted-foreground text-xl font-normal">({itemCount} items)</span>
        </h1>
        <Button variant="ghost" size="sm" className="text-muted-foreground" onClick={clearCart}>
          Clear all
        </Button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product.id} className="flex gap-4 p-4 rounded-2xl border border-border bg-card">
              <Link href={`/products/${product.id}`} className="relative h-24 w-24 rounded-xl overflow-hidden bg-secondary/40 shrink-0">
                <Image src={product.image} alt={product.name} fill className="object-cover" sizes="96px" />
              </Link>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <Link href={`/products/${product.id}`} className="font-semibold text-sm hover:text-accent transition-colors line-clamp-2">
                    {product.name}
                  </Link>
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground capitalize mt-0.5">{product.category}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-1 border border-border rounded-lg">
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-r-none" onClick={() => updateQuantity(product.id, quantity - 1)}>
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-7 text-center text-sm font-medium">{quantity}</span>
                    <Button variant="ghost" size="icon" className="h-7 w-7 rounded-l-none" onClick={() => updateQuantity(product.id, quantity + 1)}>
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                  <span className="font-bold">${(product.price * quantity).toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}

          <Link href="/products" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mt-4">
            <ArrowLeft className="h-4 w-4" /> Continue Shopping
          </Link>
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="sticky top-24 rounded-2xl border border-border bg-card p-6 space-y-4">
            <h2 className="font-bold text-lg">Order Summary</h2>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 dark:text-green-400">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tax (8%)</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              {total < 99 && (
                <p className="text-xs text-muted-foreground bg-secondary/50 p-2 rounded-lg">
                  Add ${(99 - total).toFixed(2)} more for free shipping!
                </p>
              )}
            </div>
            <Separator />
            <div className="flex justify-between font-bold text-lg">
              <span>{t("total")}</span>
              <span>${grandTotal.toFixed(2)}</span>
            </div>
            {user ? (
              <Button size="lg" className="w-full gap-2">
                {t("checkout")} <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <div className="space-y-2">
                <Button size="lg" className="w-full gap-2" asChild>
                  <Link href="/auth/login">
                    Sign in to Checkout <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <p className="text-xs text-center text-muted-foreground">
                  Or <Link href="/auth/register" className="underline hover:text-foreground">create an account</Link>
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

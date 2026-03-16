"use client"

import Link from "next/link"
import { useLanguage } from "@/components/language-provider"
import { Laptop, Smartphone, Headphones } from "lucide-react"

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="border-t border-border bg-secondary/30 mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-foreground text-background font-bold text-sm">
                TN
              </div>
              <span className="font-semibold text-lg tracking-tight">TechNova</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Premium technology products for people who demand the best. Curated, delivered fast.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Shop</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/products" className="hover:text-foreground transition-colors">{t("products")}</Link></li>
              <li><Link href="/category/smartphones" className="hover:text-foreground transition-colors flex items-center gap-1"><Smartphone className="h-3 w-3" />{t("smartphones")}</Link></li>
              <li><Link href="/category/accessories" className="hover:text-foreground transition-colors flex items-center gap-1"><Headphones className="h-3 w-3" />{t("accessories")}</Link></li>
              <li><Link href="/category/computers" className="hover:text-foreground transition-colors flex items-center gap-1"><Laptop className="h-3 w-3" />{t("computers")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Account</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/auth/login" className="hover:text-foreground transition-colors">{t("login")}</Link></li>
              <li><Link href="/auth/register" className="hover:text-foreground transition-colors">{t("register")}</Link></li>
              <li><Link href="/cart" className="hover:text-foreground transition-colors">{t("cart")}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-sm mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><span className="hover:text-foreground transition-colors cursor-pointer">FAQ</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Shipping</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Returns</span></li>
              <li><span className="hover:text-foreground transition-colors cursor-pointer">Contact</span></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 TechNova. All rights reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-foreground cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-foreground cursor-pointer transition-colors">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

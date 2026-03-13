'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/utils';
import { platformInfo } from '@/data/products';

export function CartDrawer() {
  const { items, updateQuantity, removeItem, getSubtotal, clearCart } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-12">
        <ShoppingBag className="h-16 w-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">Your cart is empty</h3>
        <p className="text-muted-foreground text-sm mb-4">
          Looks like you haven&apos;t added anything yet.
        </p>
        <Button asChild>
          <Link href="/store">Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between pb-4">
        <h2 className="text-lg font-semibold">Shopping Cart</h2>
        <Button variant="ghost" size="sm" onClick={clearCart} className="text-muted-foreground">
          Clear All
        </Button>
      </div>

      <ScrollArea className="flex-1 -mx-6 px-6">
        <div className="space-y-4">
          {items.map((item) => (
            <div key={item.id} className="flex gap-4">
              {/* Product Image */}
              <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                <Image
                  src={item.product.image}
                  alt={item.product.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Product Details */}
              <div className="flex-1 min-w-0">
                <Link
                  href={`/product/${item.product.slug}`}
                  className="font-medium text-sm hover:text-emerald-500 transition-colors line-clamp-1"
                >
                  {item.product.name}
                </Link>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {platformInfo[item.product.platform]?.name} • {item.product.region}
                </p>
                <p className="text-xs font-medium text-emerald-500 mt-0.5">
                  {item.denomination.displayValue}
                </p>
                
                <div className="flex items-center justify-between mt-2">
                  {/* Quantity Controls */}
                  <div className="flex items-center gap-1">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    >
                      <Minus className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm">{item.quantity}</span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-7 w-7"
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>

                  {/* Price & Remove */}
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">
                      {formatPrice(item.denomination.price * item.quantity)}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 text-muted-foreground hover:text-red-500"
                      onClick={() => removeItem(item.id)}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      <Separator className="my-4" />

      {/* Cart Summary */}
      <div className="space-y-4">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold">{formatPrice(getSubtotal())}</span>
        </div>
        
        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" asChild>
            <Link href="/cart">View Cart</Link>
          </Button>
          <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700" asChild>
            <Link href="/checkout">Checkout</Link>
          </Button>
        </div>
        
        <p className="text-xs text-center text-muted-foreground">
          Secure checkout powered by industry-leading encryption
        </p>
      </div>
    </div>
  );
}

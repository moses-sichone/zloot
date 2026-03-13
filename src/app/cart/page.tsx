'use client';

import Link from 'next/link';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CartItems } from '@/components/cart/CartItems';
import { OrderSummary } from '@/components/cart/OrderSummary';
import { useCartStore } from '@/store/cart';
import { formatPrice } from '@/lib/utils';

export default function CartPage() {
  const { items, getSubtotal } = useCartStore();
  
  const subtotal = getSubtotal();
  const discount = items.reduce((sum, item) => {
    if (item.denomination.originalPrice && item.denomination.originalPrice > item.denomination.price) {
      return sum + (item.denomination.originalPrice - item.denomination.price) * item.quantity;
    }
    return sum;
  }, 0);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-muted-foreground mt-1">
            {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {items.length === 0 ? (
          <CartItems />
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <CartItems />
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="sticky top-24">
                <CardHeader>
                  <CardTitle>Order Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    {items.map((item) => (
                      <div key={item.id} className="flex justify-between text-sm">
                        <div className="flex-1 min-w-0 mr-2">
                          <p className="font-medium truncate">{item.product.name}</p>
                          <p className="text-muted-foreground text-xs">
                            {item.denomination.displayValue} × {item.quantity}
                          </p>
                        </div>
                        <span className="font-medium">
                          {formatPrice(item.denomination.price * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <Separator />

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>{formatPrice(subtotal)}</span>
                    </div>
                    
                    {discount > 0 && (
                      <div className="flex justify-between text-sm text-emerald-600">
                        <span>You save</span>
                        <span>{formatPrice(discount)}</span>
                      </div>
                    )}
                    
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Delivery</span>
                      <span className="text-emerald-600">Free (Instant)</span>
                    </div>
                  </div>

                  <Separator />

                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span className="text-emerald-500">{formatPrice(subtotal)}</span>
                  </div>

                  <Button 
                    size="lg" 
                    className="w-full bg-emerald-600 hover:bg-emerald-700" 
                    asChild
                  >
                    <Link href="/checkout">
                      Proceed to Checkout <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>

                  <Button variant="outline" className="w-full" asChild>
                    <Link href="/store">
                      Continue Shopping
                    </Link>
                  </Button>

                  <div className="pt-4 text-center text-xs text-muted-foreground space-y-1">
                    <p>🔒 Secure checkout with SSL encryption</p>
                    <p>⚡ Instant digital delivery</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

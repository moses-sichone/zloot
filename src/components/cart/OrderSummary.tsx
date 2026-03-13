import { formatPrice } from '@/lib/utils';

interface OrderSummaryProps {
  items: Array<{
    product: { name: string; image: string };
    denomination: { displayValue: string; price: number };
    quantity: number;
  }>;
  showCheckoutButton?: boolean;
}

export function OrderSummary({ items, showCheckoutButton = false }: OrderSummaryProps) {
  const subtotal = items.reduce(
    (sum, item) => sum + item.denomination.price * item.quantity,
    0
  );

  const discount = items.reduce((sum, item) => {
    if (item.denomination.price < (item.denomination as any).originalPrice) {
      return sum + ((item.denomination as any).originalPrice - item.denomination.price) * item.quantity;
    }
    return sum;
  }, 0);

  const total = subtotal;

  return (
    <div className="bg-card rounded-lg border p-6">
      <h3 className="font-semibold text-lg mb-4">Order Summary</h3>
      
      <div className="space-y-3 mb-4">
        {items.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{item.product.name}</p>
              <p className="text-muted-foreground text-xs">
                {item.denomination.displayValue} × {item.quantity}
              </p>
            </div>
            <span className="font-medium ml-2">
              {formatPrice(item.denomination.price * item.quantity)}
            </span>
          </div>
        ))}
      </div>

      <div className="border-t pt-4 space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>
        
        {discount > 0 && (
          <div className="flex justify-between text-sm text-emerald-600">
            <span>Discount</span>
            <span>-{formatPrice(discount)}</span>
          </div>
        )}
        
        <div className="flex justify-between text-sm">
          <span className="text-muted-foreground">Delivery</span>
          <span className="text-emerald-600">Free</span>
        </div>
        
        <div className="border-t pt-2 mt-2">
          <div className="flex justify-between font-semibold">
            <span>Total</span>
            <span className="text-lg">{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

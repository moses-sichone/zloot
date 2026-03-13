'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { CreditCard, Wallet, Bitcoin, Building2, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/store/cart';
import { useAuthStore } from '@/store/auth';
import { orderApi } from '@/services/api';
import { toast } from 'sonner';
import { PaymentMethod, OrderItem } from '@/types';

const checkoutSchema = z.object({
  email: z.string().email('Please enter a valid email address'),
  name: z.string().optional(),
  phone: z.string().optional(),
  paymentMethod: z.enum(['card', 'paypal', 'crypto', 'bank-transfer']),
});

type CheckoutFormValues = z.infer<typeof checkoutSchema>;

const paymentMethods = [
  {
    id: 'card' as PaymentMethod,
    name: 'Credit/Debit Card',
    icon: CreditCard,
    description: 'Visa, Mastercard, American Express',
    fee: 0,
  },
  {
    id: 'paypal' as PaymentMethod,
    name: 'PayPal',
    icon: Wallet,
    description: 'Pay with your PayPal account',
    fee: 0,
  },
  {
    id: 'crypto' as PaymentMethod,
    name: 'Cryptocurrency',
    icon: Bitcoin,
    description: 'Bitcoin, Ethereum, USDT',
    fee: -2, // 2% discount
  },
  {
    id: 'bank-transfer' as PaymentMethod,
    name: 'Bank Transfer',
    icon: Building2,
    description: 'Direct bank transfer',
    fee: 0,
  },
];

interface CheckoutFormProps {
  onSuccess?: (orderId: string) => void;
}

export function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { items, getSubtotal, clearCart } = useCartStore();
  const { user, addOrder } = useAuthStore();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      email: user?.email || '',
      name: user?.name || '',
      phone: '',
      paymentMethod: 'card',
    },
  });

  const selectedPaymentMethod = form.watch('paymentMethod');
  const subtotal = getSubtotal();
  const paymentFee = selectedPaymentMethod === 'crypto' 
    ? subtotal * -0.02 
    : 0;
  const total = subtotal + paymentFee;

  const onSubmit = async (data: CheckoutFormValues) => {
    if (items.length === 0) {
      toast.error('Your cart is empty');
      return;
    }

    setIsSubmitting(true);

    try {
      const orderItems: OrderItem[] = items.map(item => ({
        id: item.id,
        product: item.product,
        denomination: item.denomination,
        quantity: item.quantity,
        price: item.denomination.price,
      }));

      const response = await orderApi.create({
        items: orderItems,
        customer: {
          email: data.email,
          name: data.name,
          phone: data.phone,
        },
        subtotal,
        discount: Math.abs(paymentFee),
        total,
        paymentMethod: data.paymentMethod,
        status: 'paid',
      });

      if (response.success) {
        addOrder(response.data);
        clearCart();
        toast.success('Order placed successfully!');
        
        if (onSuccess) {
          onSuccess(response.data.id);
        } else {
          router.push(`/order-confirmation?order=${response.data.orderNumber}`);
        }
      }
    } catch (error) {
      toast.error('Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {/* Customer Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Customer Information</h3>
          
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email Address *</FormLabel>
                <FormControl>
                  <Input 
                    type="email" 
                    placeholder="your@email.com" 
                    {...field} 
                  />
                </FormControl>
                <FormMessage />
                <p className="text-xs text-muted-foreground">
                  Your gift card codes will be sent to this email
                </p>
              </FormItem>
            )}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="John Doe" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone (Optional)</FormLabel>
                  <FormControl>
                    <Input placeholder="+1 234 567 8900" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
        </div>

        <Separator />

        {/* Payment Method */}
        <div className="space-y-4">
          <h3 className="font-semibold text-lg">Payment Method</h3>
          
          <FormField
            control={form.control}
            name="paymentMethod"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <RadioGroup
                    onValueChange={field.onChange}
                    value={field.value}
                    className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                  >
                    {paymentMethods.map((method) => (
                      <Label
                        key={method.id}
                        htmlFor={method.id}
                        className={`flex items-start gap-3 p-4 rounded-lg border cursor-pointer transition-colors ${
                          field.value === method.id
                            ? 'border-emerald-500 bg-emerald-500/5'
                            : 'hover:bg-muted/50'
                        }`}
                      >
                        <RadioGroupItem value={method.id} id={method.id} className="mt-1" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <method.icon className="h-5 w-5" />
                            <span className="font-medium">{method.name}</span>
                          </div>
                          <p className="text-xs text-muted-foreground mt-1">
                            {method.description}
                          </p>
                          {method.fee < 0 && (
                            <p className="text-xs text-emerald-600 mt-1 font-medium">
                              Save {Math.abs(method.fee)}%
                            </p>
                          )}
                        </div>
                      </Label>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Separator />

        {/* Order Total */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          
          {paymentFee < 0 && (
            <div className="flex justify-between text-sm text-emerald-600">
              <span>Crypto Discount (2%)</span>
              <span>-${Math.abs(paymentFee).toFixed(2)}</span>
            </div>
          )}
          
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Delivery</span>
            <span className="text-emerald-600">Free (Instant)</span>
          </div>
          
          <Separator />
          
          <div className="flex justify-between font-semibold text-lg">
            <span>Total</span>
            <span className="text-emerald-500">${total.toFixed(2)}</span>
          </div>
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          size="lg"
          className="w-full bg-emerald-600 hover:bg-emerald-700"
          disabled={isSubmitting || items.length === 0}
        >
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing...
            </>
          ) : (
            `Pay $${total.toFixed(2)}`
          )}
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          By placing this order, you agree to our{' '}
          <a href="/terms" className="underline hover:text-foreground">Terms of Service</a>
          {' '}and{' '}
          <a href="/privacy" className="underline hover:text-foreground">Privacy Policy</a>
        </p>
      </form>
    </Form>
  );
}

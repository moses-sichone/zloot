'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { 
  Star, 
  MapPin, 
  ShoppingCart, 
  Heart, 
  Share2, 
  Shield, 
  Zap, 
  Clock,
  ChevronLeft,
  Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductGrid } from '@/components/product/ProductGrid';
import { productApi } from '@/services/api';
import { useCartStore } from '@/store/cart';
import { Product, Denomination } from '@/types';
import { formatPrice } from '@/lib/utils';
import { platformInfo, regionInfo } from '@/data/products';
import { toast } from 'sonner';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params.slug as string;
  
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDenomination, setSelectedDenomination] = useState<Denomination | null>(null);
  const [quantity, setQuantity] = useState(1);
  
  const { addItem, openCart } = useCartStore();

  useEffect(() => {
    const loadProduct = async () => {
      setLoading(true);
      try {
        const productData = await productApi.getBySlug(slug);
        if (productData) {
          setProduct(productData);
          setSelectedDenomination(productData.denominations[0]);
          
          // Load related products
          const related = await productApi.getByPlatform(productData.platform);
          setRelatedProducts(related.filter(p => p.id !== productData.id).slice(0, 4));
        }
      } catch (error) {
        console.error('Failed to load product:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProduct();
  }, [slug]);

  const handleAddToCart = () => {
    if (!product || !selectedDenomination) return;
    
    addItem(product, selectedDenomination, quantity);
    toast.success('Added to cart!', {
      description: `${product.name} - ${selectedDenomination.displayValue}`,
    });
  };

  const handleBuyNow = () => {
    if (!product || !selectedDenomination) return;
    
    addItem(product, selectedDenomination, quantity);
    router.push('/checkout');
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="aspect-square rounded-lg skeleton-shimmer" />
          <div className="space-y-4">
            <div className="h-8 rounded skeleton-shimmer" />
            <div className="h-4 w-2/3 rounded skeleton-shimmer" />
            <div className="h-4 w-1/2 rounded skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The product you&apos;re looking for doesn&apos;t exist or has been removed.
        </p>
        <Button asChild>
          <Link href="/store">Browse Products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8 text-muted-foreground">
          <Link href="/" className="hover:text-foreground">Home</Link>
          <span>/</span>
          <Link href="/store" className="hover:text-foreground">Store</Link>
          <span>/</span>
          <Link 
            href={`/store?platform=${product.platform}`} 
            className="hover:text-foreground"
          >
            {platformInfo[product.platform]?.name}
          </Link>
          <span>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>

        {/* Main Product Section */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Product Image */}
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-muted to-muted/50">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            {/* Badges */}
            <div className="absolute top-4 left-4 flex flex-col gap-2">
              {product.featured && (
                <Badge className="bg-amber-500">Featured</Badge>
              )}
              {selectedDenomination?.discount && selectedDenomination.discount > 0 && (
                <Badge className="bg-red-500">-{selectedDenomination.discount}% OFF</Badge>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            {/* Platform & Region */}
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="text-sm">
                {platformInfo[product.platform]?.icon} {platformInfo[product.platform]?.name}
              </Badge>
              <Badge variant="outline" className="text-sm">
                <MapPin className="h-3 w-3 mr-1" />
                {regionInfo[product.region]?.flag} {regionInfo[product.region]?.name}
              </Badge>
            </div>

            {/* Title */}
            <h1 className="text-3xl lg:text-4xl font-bold">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-muted-foreground'
                    }`}
                  />
                ))}
                <span className="ml-2 font-medium">{product.rating}</span>
              </div>
              <span className="text-muted-foreground">
                ({product.reviewCount.toLocaleString()} reviews)
              </span>
            </div>

            {/* Short Description */}
            <p className="text-muted-foreground text-lg">
              {product.shortDescription}
            </p>

            <Separator />

            {/* Denominations */}
            <div className="space-y-4">
              <h3 className="font-semibold">Select Denomination</h3>
              <RadioGroup
                value={selectedDenomination?.id}
                onValueChange={(value) => {
                  const denom = product.denominations.find(d => d.id === value);
                  if (denom) setSelectedDenomination(denom);
                }}
                className="grid grid-cols-2 sm:grid-cols-3 gap-3"
              >
                {product.denominations.map((denom) => (
                  <Label
                    key={denom.id}
                    htmlFor={denom.id}
                    className={`flex flex-col items-center p-4 rounded-lg border cursor-pointer transition-all ${
                      selectedDenomination?.id === denom.id
                        ? 'border-emerald-500 bg-emerald-500/5'
                        : 'hover:border-muted-foreground/50'
                    } ${!denom.inStock ? 'opacity-50 cursor-not-allowed' : ''}`}
                  >
                    <RadioGroupItem value={denom.id} id={denom.id} className="sr-only" />
                    <span className="font-semibold text-lg">{denom.displayValue}</span>
                    <div className="text-sm mt-1">
                      {denom.originalPrice && denom.originalPrice > denom.price ? (
                        <div className="text-center">
                          <span className="text-emerald-500 font-medium">
                            {formatPrice(denom.price)}
                          </span>
                          <span className="text-muted-foreground line-through ml-2 text-xs">
                            {formatPrice(denom.originalPrice)}
                          </span>
                        </div>
                      ) : (
                        <span className="text-emerald-500 font-medium">
                          {formatPrice(denom.price)}
                        </span>
                      )}
                    </div>
                    {!denom.inStock && (
                      <span className="text-xs text-muted-foreground mt-1">Out of stock</span>
                    )}
                  </Label>
                ))}
              </RadioGroup>
            </div>

            {/* Quantity */}
            <div className="space-y-2">
              <h3 className="font-semibold">Quantity</h3>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </Button>
              </div>
            </div>

            {/* Price Summary */}
            <Card className="bg-muted/50">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground">Total</span>
                  <span className="text-2xl font-bold text-emerald-500">
                    {selectedDenomination && formatPrice(selectedDenomination.price * quantity)}
                  </span>
                </div>
                {selectedDenomination?.originalPrice && selectedDenomination.originalPrice > selectedDenomination.price && (
                  <div className="flex items-center gap-2 text-sm text-emerald-600">
                    <Check className="h-4 w-4" />
                    You save {formatPrice((selectedDenomination.originalPrice - selectedDenomination.price) * quantity)}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                size="lg"
                className="flex-1 bg-emerald-600 hover:bg-emerald-700"
                onClick={handleAddToCart}
                disabled={!selectedDenomination?.inStock}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1"
                onClick={handleBuyNow}
                disabled={!selectedDenomination?.inStock}
              >
                Buy Now
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              <div className="text-center">
                <Zap className="h-6 w-6 mx-auto mb-1 text-emerald-500" />
                <span className="text-xs text-muted-foreground">Instant Delivery</span>
              </div>
              <div className="text-center">
                <Shield className="h-6 w-6 mx-auto mb-1 text-emerald-500" />
                <span className="text-xs text-muted-foreground">Secure Payment</span>
              </div>
              <div className="text-center">
                <Clock className="h-6 w-6 mx-auto mb-1 text-emerald-500" />
                <span className="text-xs text-muted-foreground">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>

        {/* Product Details Tabs */}
        <Tabs defaultValue="description" className="mt-12">
          <TabsList className="w-full justify-start">
            <TabsTrigger value="description">Description</TabsTrigger>
            <TabsTrigger value="redemption">How to Redeem</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>
          
          <TabsContent value="description" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="prose prose-invert max-w-none">
                  <p className="text-muted-foreground leading-relaxed">
                    {product.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="redemption" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold mb-4">How to Redeem Your {product.name}</h3>
                <ol className="space-y-3 text-muted-foreground">
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-medium">1</span>
                    <span>Check your email for the gift card code after purchase</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-medium">2</span>
                    <span>Go to the {platformInfo[product.platform]?.name} Store on your device</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-medium">3</span>
                    <span>Navigate to &quot;Redeem Code&quot; or &quot;Add Funds&quot; section</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-medium">4</span>
                    <span>Enter your gift card code exactly as shown</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center text-sm font-medium">5</span>
                    <span>Confirm and enjoy your credit!</span>
                  </li>
                </ol>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="reviews" className="mt-6">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center gap-8 mb-6">
                  <div className="text-center">
                    <div className="text-4xl font-bold">{product.rating}</div>
                    <div className="flex items-center justify-center gap-1 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(product.rating)
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-muted-foreground'
                          }`}
                        />
                      ))}
                    </div>
                    <div className="text-sm text-muted-foreground mt-1">
                      {product.reviewCount.toLocaleString()} reviews
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground text-center">
                  Customer reviews will be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-2xl font-bold mb-6">Related Products</h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>
    </div>
  );
}

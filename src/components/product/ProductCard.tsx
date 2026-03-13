'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Product } from '@/types';
import { formatPrice } from '@/lib/utils';
import { platformInfo, regionInfo } from '@/data/products';

interface ProductCardProps {
  product: Product;
  showQuickAdd?: boolean;
}

export function ProductCard({ product, showQuickAdd = true }: ProductCardProps) {
  const lowestPrice = Math.min(...product.denominations.map(d => d.price));
  const highestOriginalPrice = Math.max(...product.denominations.map(d => d.originalPrice || d.price));
  const hasDiscount = product.denominations.some(d => d.discount && d.discount > 0);
  const maxDiscount = Math.max(...product.denominations.map(d => d.discount || 0));

  return (
    <Card className="group overflow-hidden border-border/50 hover:border-emerald-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/5">
      <Link href={`/product/${product.slug}`}>
        {/* Image Container */}
        <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-muted to-muted/50">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          
          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {product.featured && (
              <Badge className="bg-amber-500 hover:bg-amber-600 text-xs">
                Featured
              </Badge>
            )}
            {hasDiscount && maxDiscount > 0 && (
              <Badge className="bg-red-500 hover:bg-red-600 text-xs">
                -{maxDiscount}%
              </Badge>
            )}
          </div>
          
          {/* Platform Badge */}
          <div className="absolute top-2 right-2">
            <Badge variant="secondary" className="text-xs bg-background/80 backdrop-blur">
              {platformInfo[product.platform]?.icon} {platformInfo[product.platform]?.name}
            </Badge>
          </div>
          
          {/* Overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </Link>

      <CardContent className="p-4">
        <Link href={`/product/${product.slug}`}>
          {/* Product Info */}
          <h3 className="font-semibold text-sm line-clamp-2 mb-1 group-hover:text-emerald-500 transition-colors">
            {product.name}
          </h3>
          
          {/* Region */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
            <MapPin className="h-3 w-3" />
            <span>{regionInfo[product.region]?.flag} {regionInfo[product.region]?.name}</span>
          </div>
          
          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">
              ({product.reviewCount.toLocaleString()})
            </span>
          </div>
        </Link>

        {/* Price */}
        <div className="flex items-end justify-between mb-3">
          <div>
            <span className="text-xs text-muted-foreground">From</span>
            <div className="flex items-baseline gap-2">
              <span className="text-lg font-bold text-emerald-500">
                {formatPrice(lowestPrice)}
              </span>
              {hasDiscount && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(highestOriginalPrice)}
                </span>
              )}
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            {product.denominations.length} options
          </div>
        </div>

        {/* Quick Add Button */}
        {showQuickAdd && (
          <Button 
            className="w-full bg-emerald-600 hover:bg-emerald-700 group-hover:bg-emerald-600 transition-colors"
            asChild
          >
            <Link href={`/product/${product.slug}`}>
              View Options
            </Link>
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

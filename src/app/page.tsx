'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Star, Zap, Shield, Clock, CreditCard, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ProductGrid } from '@/components/product/ProductGrid';
import { productApi } from '@/services/api';
import { Product } from '@/types';
import { platformInfo } from '@/data/products';

const features = [
  {
    icon: Zap,
    title: 'Instant Delivery',
    description: 'Receive your digital codes within minutes of purchase',
  },
  {
    icon: Shield,
    title: 'Secure Payment',
    description: 'All transactions protected with bank-grade encryption',
  },
  {
    icon: Clock,
    title: '24/7 Support',
    description: 'Our support team is always here to help you',
  },
  {
    icon: CreditCard,
    title: 'Multiple Payment Options',
    description: 'Pay with cards, PayPal, crypto, and more',
  },
];

const platforms = [
  { key: 'playstation', name: 'PlayStation', icon: '🎮', href: '/store?platform=playstation', color: 'from-blue-600 to-blue-800' },
  { key: 'xbox', name: 'Xbox', icon: '🎮', href: '/store?platform=xbox', color: 'from-green-600 to-green-800' },
  { key: 'steam', name: 'Steam', icon: '🎮', href: '/store?platform=steam', color: 'from-slate-600 to-slate-800' },
  { key: 'nintendo', name: 'Nintendo', icon: '🎮', href: '/store?platform=nintendo', color: 'from-red-600 to-red-800' },
  { key: 'google-play', name: 'Google Play', icon: '📱', href: '/store?platform=google-play', color: 'from-emerald-500 to-emerald-700' },
  { key: 'app-store', name: 'App Store', icon: '📱', href: '/store?platform=app-store', color: 'from-sky-500 to-sky-700' },
];

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [popularProducts, setPopularProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const [featured, popular] = await Promise.all([
          productApi.getFeatured(),
          productApi.getPopular(),
        ]);
        setFeaturedProducts(featured);
        setPopularProducts(popular);
      } catch (error) {
        console.error('Failed to load products:', error);
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-emerald-800 to-teal-900 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
        
        <div className="container mx-auto px-4 py-16 md:py-24 relative">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div className="text-center lg:text-left">
              <Badge className="mb-4 bg-emerald-500/20 text-emerald-300 border-emerald-500/30">
                🎮 Digital Gaming Store
              </Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
                Gaming Gift Cards,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-300 to-teal-300">
                  Instant Delivery
                </span>
              </h1>
              <p className="text-lg md:text-xl text-emerald-100/80 mb-8 max-w-xl mx-auto lg:mx-0">
                Get PlayStation, Xbox, Steam, Nintendo gift cards and more at the best prices. 
                Instant digital delivery, 24/7 support, and secure payments.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-100 text-lg px-8" asChild>
                  <Link href="/store">
                    Browse Store <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10 text-lg px-8" asChild>
                  <Link href="/about">
                    Learn More
                  </Link>
                </Button>
              </div>
              
              {/* Trust badges */}
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-6 text-sm text-emerald-200/70">
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <span>4.9/5 Rating</span>
                </div>
                <div className="flex items-center gap-2">
                  <Gift className="h-4 w-4" />
                  <span>100K+ Customers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4" />
                  <span>Secure</span>
                </div>
              </div>
            </div>
            
            {/* Hero Image / Product Cards */}
            <div className="hidden lg:block relative">
              <div className="grid grid-cols-2 gap-4">
                {featuredProducts.slice(0, 4).map((product, index) => (
                  <div
                    key={product.id}
                    className={`bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 transform ${
                      index % 2 === 0 ? 'translate-y-4' : '-translate-y-4'
                    } hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <div className="aspect-square relative rounded-lg overflow-hidden mb-3 bg-gradient-to-br from-white/20 to-white/5">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <p className="text-sm font-medium text-white truncate">{product.name}</p>
                    <p className="text-emerald-300 font-bold">From ${Math.min(...product.denominations.map(d => d.price)).toFixed(2)}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold text-center mb-8">Shop by Platform</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {platforms.map((platform) => (
              <Link
                key={platform.key}
                href={platform.href}
                className="group"
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all hover:border-emerald-500/50 hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-br ${platform.color} flex items-center justify-center text-2xl mb-3 group-hover:scale-110 transition-transform`}>
                      {platform.icon}
                    </div>
                    <p className="font-medium">{platform.name}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose GameCardsPro?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              We&apos;re committed to providing the best experience for gamers worldwide
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border/50 hover:border-emerald-500/50 transition-colors">
                <CardContent className="p-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-emerald-500" />
                  </div>
                  <h3 className="font-semibold mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Featured Products</h2>
              <p className="text-muted-foreground mt-1">Top picks curated just for you</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex">
              <Link href="/store">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg skeleton-shimmer" />
              ))}
            </div>
          ) : (
            <ProductGrid products={featuredProducts.slice(0, 4)} />
          )}
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold">Popular Products</h2>
              <p className="text-muted-foreground mt-1">Best sellers loved by our customers</p>
            </div>
            <Button variant="outline" asChild className="hidden sm:flex">
              <Link href="/store">
                View All <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="aspect-[4/3] rounded-lg skeleton-shimmer" />
              ))}
            </div>
          ) : (
            <ProductGrid products={popularProducts.slice(0, 8)} />
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Gaming?
          </h2>
          <p className="text-lg text-emerald-100 mb-8 max-w-2xl mx-auto">
            Browse our extensive collection of gaming gift cards and digital products. 
            Get instant delivery on all purchases.
          </p>
          <Button size="lg" className="bg-white text-emerald-900 hover:bg-emerald-100 text-lg px-8" asChild>
            <Link href="/store">
              Shop Now <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}

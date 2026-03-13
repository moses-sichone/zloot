'use client';

import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { SlidersHorizontal, Grid, List, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ProductGrid } from '@/components/product/ProductGrid';
import { CategorySidebar } from '@/components/product/CategorySidebar';
import { productApi } from '@/services/api';
import { Product, Platform, Region, Category, ProductFilters } from '@/types';

const sortOptions = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'name', label: 'Name: A-Z' },
];

export default function StorePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  
  // Filter states
  const [selectedPlatforms, setSelectedPlatforms] = useState<Platform[]>(
    searchParams.get('platform') ? [searchParams.get('platform') as Platform] : []
  );
  const [selectedRegions, setSelectedRegions] = useState<Region[]>(
    searchParams.get('region') ? [searchParams.get('region') as Region] : []
  );
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 200]);
  const [sortBy, setSortBy] = useState<string>(searchParams.get('sort') || 'featured');

  // Load products
  const loadProducts = useCallback(async () => {
    setLoading(true);
    try {
      const filters: ProductFilters = {
        platform: selectedPlatforms.length > 0 ? selectedPlatforms : undefined,
        region: selectedRegions.length > 0 ? selectedRegions : undefined,
        category: selectedCategories.length > 0 ? selectedCategories : undefined,
        minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
        maxPrice: priceRange[1] < 200 ? priceRange[1] : undefined,
        search: searchQuery || undefined,
        sortBy: sortBy === 'featured' ? undefined : sortBy as ProductFilters['sortBy'],
      };
      
      const response = await productApi.getAll(filters);
      setProducts(response.data);
    } catch (error) {
      console.error('Failed to load products:', error);
    } finally {
      setLoading(false);
    }
  }, [selectedPlatforms, selectedRegions, selectedCategories, priceRange, searchQuery, sortBy]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  // Handle search
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    loadProducts();
  };

  // Clear all filters
  const clearFilters = () => {
    setSelectedPlatforms([]);
    setSelectedRegions([]);
    setSelectedCategories([]);
    setPriceRange([0, 200]);
    setSearchQuery('');
    setSortBy('featured');
    router.push('/store');
  };

  // Update URL with filters
  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedPlatforms.length > 0) params.set('platform', selectedPlatforms[0]);
    if (selectedRegions.length > 0) params.set('region', selectedRegions[0]);
    if (searchQuery) params.set('search', searchQuery);
    if (sortBy !== 'featured') params.set('sort', sortBy);
    
    const queryString = params.toString();
    if (queryString) {
      router.push(`/store?${queryString}`, { scroll: false });
    }
  }, [selectedPlatforms, selectedRegions, searchQuery, sortBy, router]);

  const hasActiveFilters = 
    selectedPlatforms.length > 0 || 
    selectedRegions.length > 0 || 
    selectedCategories.length > 0 ||
    searchQuery !== '' ||
    priceRange[0] > 0 || 
    priceRange[1] < 200;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Digital Store</h1>
          <p className="text-muted-foreground">
            Browse our collection of gaming gift cards and digital products
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <form onSubmit={handleSearch} className="flex-1 flex gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button type="submit">Search</Button>
          </form>
          
          <div className="flex gap-2">
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex items-center gap-2 mb-6 flex-wrap">
            <span className="text-sm text-muted-foreground">Active filters:</span>
            {selectedPlatforms.map((p) => (
              <Button
                key={p}
                variant="secondary"
                size="sm"
                onClick={() => setSelectedPlatforms(selectedPlatforms.filter((x) => x !== p))}
                className="text-xs"
              >
                {p} ✕
              </Button>
            ))}
            {selectedRegions.map((r) => (
              <Button
                key={r}
                variant="secondary"
                size="sm"
                onClick={() => setSelectedRegions(selectedRegions.filter((x) => x !== r))}
                className="text-xs"
              >
                {r} ✕
              </Button>
            ))}
            {searchQuery && (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setSearchQuery('')}
                className="text-xs"
              >
                Search: {searchQuery} ✕
              </Button>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={clearFilters}
              className="text-xs text-muted-foreground"
            >
              Clear all
            </Button>
          </div>
        )}

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Sidebar */}
          <CategorySidebar
            selectedPlatforms={selectedPlatforms}
            selectedRegions={selectedRegions}
            selectedCategories={selectedCategories}
            priceRange={priceRange}
            onPlatformChange={setSelectedPlatforms}
            onRegionChange={setSelectedRegions}
            onCategoryChange={setSelectedCategories}
            onPriceChange={setPriceRange}
            onClearFilters={clearFilters}
          />

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[...Array(9)].map((_, i) => (
                  <div key={i} className="space-y-3">
                    <div className="aspect-[4/3] rounded-lg skeleton-shimmer" />
                    <div className="h-4 rounded skeleton-shimmer" />
                    <div className="h-4 w-2/3 rounded skeleton-shimmer" />
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm text-muted-foreground">
                    Showing {products.length} products
                  </p>
                </div>
                <ProductGrid products={products} />
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

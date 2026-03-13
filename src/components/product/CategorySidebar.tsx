'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ChevronDown, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Slider } from '@/components/ui/slider';
import { Platform, Region, Category } from '@/types';
import { platformInfo, regionInfo } from '@/data/products';
import { useState } from 'react';

interface CategorySidebarProps {
  selectedPlatforms: Platform[];
  selectedRegions: Region[];
  selectedCategories: Category[];
  priceRange: [number, number];
  onPlatformChange: (platforms: Platform[]) => void;
  onRegionChange: (regions: Region[]) => void;
  onCategoryChange: (categories: Category[]) => void;
  onPriceChange: (range: [number, number]) => void;
  onClearFilters: () => void;
}

const platforms: { value: Platform; label: string }[] = [
  { value: 'playstation', label: 'PlayStation' },
  { value: 'xbox', label: 'Xbox' },
  { value: 'steam', label: 'Steam' },
  { value: 'nintendo', label: 'Nintendo' },
  { value: 'google-play', label: 'Google Play' },
  { value: 'app-store', label: 'App Store' },
];

const regions: { value: Region; label: string }[] = [
  { value: 'US', label: 'United States' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'EU', label: 'Europe' },
  { value: 'ZA', label: 'South Africa' },
  { value: 'GLOBAL', label: 'Global' },
];

const categories: { value: Category; label: string }[] = [
  { value: 'gift-cards', label: 'Gift Cards' },
  { value: 'games', label: 'Games' },
  { value: 'subscriptions', label: 'Subscriptions' },
  { value: 'credits', label: 'In-Game Credits' },
  { value: 'dlc', label: 'DLC' },
];

function FilterContent({
  selectedPlatforms,
  selectedRegions,
  selectedCategories,
  priceRange,
  onPlatformChange,
  onRegionChange,
  onCategoryChange,
  onPriceChange,
}: Omit<CategorySidebarProps, 'onClearFilters'>) {
  return (
    <div className="space-y-4">
      {/* Platforms */}
      <Accordion type="single" collapsible defaultValue="platforms">
        <AccordionItem value="platforms" className="border-none">
          <AccordionTrigger className="text-sm font-semibold py-2 hover:no-underline">
            Platform
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {platforms.map((platform) => (
                <div key={platform.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`platform-${platform.value}`}
                    checked={selectedPlatforms.includes(platform.value)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        onPlatformChange([...selectedPlatforms, platform.value]);
                      } else {
                        onPlatformChange(selectedPlatforms.filter((p) => p !== platform.value));
                      }
                    }}
                  />
                  <Label
                    htmlFor={`platform-${platform.value}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {platformInfo[platform.value]?.icon} {platform.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Regions */}
      <Accordion type="single" collapsible defaultValue="regions">
        <AccordionItem value="regions" className="border-none">
          <AccordionTrigger className="text-sm font-semibold py-2 hover:no-underline">
            Region
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {regions.map((region) => (
                <div key={region.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`region-${region.value}`}
                    checked={selectedRegions.includes(region.value)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        onRegionChange([...selectedRegions, region.value]);
                      } else {
                        onRegionChange(selectedRegions.filter((r) => r !== region.value));
                      }
                    }}
                  />
                  <Label
                    htmlFor={`region-${region.value}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {regionInfo[region.value]?.flag} {region.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Categories */}
      <Accordion type="single" collapsible defaultValue="categories">
        <AccordionItem value="categories" className="border-none">
          <AccordionTrigger className="text-sm font-semibold py-2 hover:no-underline">
            Category
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-2">
              {categories.map((category) => (
                <div key={category.value} className="flex items-center space-x-2">
                  <Checkbox
                    id={`category-${category.value}`}
                    checked={selectedCategories.includes(category.value)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        onCategoryChange([...selectedCategories, category.value]);
                      } else {
                        onCategoryChange(selectedCategories.filter((c) => c !== category.value));
                      }
                    }}
                  />
                  <Label
                    htmlFor={`category-${category.value}`}
                    className="text-sm font-normal cursor-pointer"
                  >
                    {category.label}
                  </Label>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Price Range */}
      <Accordion type="single" collapsible>
        <AccordionItem value="price" className="border-none">
          <AccordionTrigger className="text-sm font-semibold py-2 hover:no-underline">
            Price Range
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              <Slider
                value={priceRange}
                onValueChange={(value) => onPriceChange(value as [number, number])}
                max={200}
                step={5}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm text-muted-foreground">
                <span>${priceRange[0]}</span>
                <span>${priceRange[1]}+</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  );
}

export function CategorySidebar({
  selectedPlatforms,
  selectedRegions,
  selectedCategories,
  priceRange,
  onPlatformChange,
  onRegionChange,
  onCategoryChange,
  onPriceChange,
  onClearFilters,
}: CategorySidebarProps) {
  const hasFilters = 
    selectedPlatforms.length > 0 || 
    selectedRegions.length > 0 || 
    selectedCategories.length > 0 ||
    priceRange[0] > 0 || 
    priceRange[1] < 200;

  return (
    <>
      {/* Desktop Sidebar */}
      <div className="hidden lg:block w-64 flex-shrink-0">
        <div className="sticky top-20 bg-card rounded-lg border p-4">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Filters</h3>
            {hasFilters && (
              <Button
                variant="ghost"
                size="sm"
                onClick={onClearFilters}
                className="text-xs text-muted-foreground hover:text-foreground"
              >
                Clear all
              </Button>
            )}
          </div>
          <FilterContent
            selectedPlatforms={selectedPlatforms}
            selectedRegions={selectedRegions}
            selectedCategories={selectedCategories}
            priceRange={priceRange}
            onPlatformChange={onPlatformChange}
            onRegionChange={onRegionChange}
            onCategoryChange={onCategoryChange}
            onPriceChange={onPriceChange}
          />
        </div>
      </div>

      {/* Mobile Filter Sheet */}
      <div className="lg:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline" size="sm" className="gap-2">
              Filters
              {hasFilters && (
                <span className="bg-emerald-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {selectedPlatforms.length + selectedRegions.length + selectedCategories.length}
                </span>
              )}
              <ChevronDown className="h-4 w-4" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-80 overflow-y-auto">
            <SheetHeader>
              <SheetTitle>Filters</SheetTitle>
            </SheetHeader>
            <div className="mt-4">
              {hasFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onClearFilters}
                  className="mb-4"
                >
                  Clear all filters
                </Button>
              )}
              <FilterContent
                selectedPlatforms={selectedPlatforms}
                selectedRegions={selectedRegions}
                selectedCategories={selectedCategories}
                priceRange={priceRange}
                onPlatformChange={onPlatformChange}
                onRegionChange={onRegionChange}
                onCategoryChange={onCategoryChange}
                onPriceChange={onPriceChange}
              />
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}

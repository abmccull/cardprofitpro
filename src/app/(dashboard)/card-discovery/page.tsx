'use client';

import { Suspense, useState } from 'react';
import { SearchForm } from '@/app/(dashboard)/card-discovery/components/search-form';
import { SearchResults } from '@/app/(dashboard)/card-discovery/components/search-results';


export default function CardDiscoveryPage() {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState<{
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    condition?: string[];
    sortOrder?: string;
  }>({});

  const handleSearch = (
    newQuery: string,
    newFilters: {
      category?: string;
      minPrice?: number;
      maxPrice?: number;
      condition?: string[];
      sortOrder?: string;
    }
  ) => {
    setQuery(newQuery);
    setFilters(newFilters);
  };

  return (
    <div className="container py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Card Discovery</h1>
      </div>

      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading search form...</div>}>
        <SearchForm onSearch={handleSearch} />
      </Suspense>
      <SearchResults query={query} filters={filters} />
    </div>
  );
}

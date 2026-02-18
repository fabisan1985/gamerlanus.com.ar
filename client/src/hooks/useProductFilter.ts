import { useMemo } from 'react';

export interface Product {
  image: string;
  title: string;
  price: string;
  oldPrice?: string;
  badge?: string;
  category?: string;
}

export interface FilterOptions {
  searchQuery: string;
  selectedCategory: string | null;
  minPrice: number;
  maxPrice: number;
}

export function useProductFilter(
  products: Product[],
  filters: FilterOptions
) {
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Filtro de búsqueda
      const searchLower = filters.searchQuery.toLowerCase();
      const matchesSearch =
        product.title.toLowerCase().includes(searchLower) ||
        product.category?.toLowerCase().includes(searchLower);

      if (!matchesSearch) return false;

      // Filtro de categoría
      if (
        filters.selectedCategory &&
        product.category?.toLowerCase() !== filters.selectedCategory.toLowerCase()
      ) {
        return false;
      }

      // Filtro de rango de precios
      const price = parseInt(product.price) || 0;
      if (price < filters.minPrice || price > filters.maxPrice) {
        return false;
      }

      return true;
    });
  }, [products, filters]);

  return filteredProducts;
}

// Obtener todas las categorías únicas de los productos
export function getUniqueCategories(products: Product[]): string[] {
  const categories = new Set<string>();
  products.forEach((product) => {
    if (product.category) {
      categories.add(product.category);
    }
  });
  return Array.from(categories).sort();
}

// Obtener rango de precios min y max
export function getPriceRange(products: Product[]): { min: number; max: number } {
  let min = Infinity;
  let max = 0;

  products.forEach((product) => {
    const price = parseInt(product.price) || 0;
    if (price < min) min = price;
    if (price > max) max = price;
  });

  return {
    min: min === Infinity ? 0 : min,
    max: max === 0 ? 100000 : max,
  };
}

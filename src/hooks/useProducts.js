import { useQuery } from '@tanstack/react-query';
import { apiService } from '@/services/api.js';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        const data = await apiService.getProducts();
        // Handle different possible response formats
        if (Array.isArray(data)) {
          return data;
        }
        if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
          return data.data;
        }
        if (data && typeof data === 'object' && 'products' in data && Array.isArray(data.products)) {
          return data.products;
        }
        // Unexpected API response structure - return empty list so test shows no products
        console.warn('Unexpected API response structure.');
        return [];
      } catch (error) {
        console.error('Failed to fetch products from API:', error);
        return [];
      }
    },
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes (was cacheTime in older versions)
    retry: 2,
    refetchOnWindowFocus: false, // Don't refetch on window focus
    refetchOnMount: false, // Don't refetch on component mount if data exists
  });
};

export const useProduct = (id) => {
  return useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      try {
        const data = await apiService.getProduct(id);
        if (data && typeof data === 'object') {
          return data;
        }
        return null;
      } catch (error) {
        console.error('Failed to fetch product:', error);
        // Fallback to null
        return null;
      }
    },
    enabled: !!id,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: 2,
    refetchOnWindowFocus: false,
  });
};

export const useCategories = () => {
  return useQuery({
    queryKey: ['categories'],
    queryFn: async () => {
      try {
        const data = await apiService.getCategories();
        if (Array.isArray(data)) {
          return data;
        }
        // Fallback to extracting categories from products
        const products = await apiService.getProducts();
        let productArray = [];
        
        if (Array.isArray(products)) {
          productArray = products;
        } else if (products && typeof products === 'object' && 'data' in products && Array.isArray(products.data)) {
          productArray = products.data;
        } else if (products && typeof products === 'object' && 'products' in products && Array.isArray(products.products)) {
          productArray = products.products;
        } else {
          productArray = [];
        }
        
        return [...new Set(productArray.map((p) => p.category))];
      } catch (error) {
        console.error('Failed to fetch categories:', error);
        // Failed to fetch categories
        return [];
      }
    },
    staleTime: 10 * 60 * 1000, // 10 minutes
    gcTime: 15 * 60 * 1000, // 15 minutes
    retry: 2,
    refetchOnWindowFocus: false,
  });
};

export const useSearchProducts = (query) => {
  return useQuery({
    queryKey: ['products', 'search', query],
    queryFn: async () => {
      if (!query.trim()) return [];
      
      try {
        const data = await apiService.searchProducts(query);
        if (Array.isArray(data)) {
          return data;
        }
        if (data && typeof data === 'object' && 'data' in data && Array.isArray(data.data)) {
          return data.data;
        }
        // Local search fallback disabled during testing
        return [];
      } catch (error) {
        console.error('Failed to search products:', error);
        // Local search disabled; return empty
        return [];
      }
    },
    enabled: !!query.trim(),
    staleTime: 2 * 60 * 1000, // 2 minutes
    gcTime: 5 * 60 * 1000, // 5 minutes
    retry: 1,
    refetchOnWindowFocus: false,
  });
};

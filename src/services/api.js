// Simple JavaScript API client for product data fetched from a public Google Apps-Script endpoint.
// Adjust API_URL and mapping logic if the response shape changes.

// Base URL comes from Vite environment variable.
const API_URL = import.meta.env.VITE_API_URL;

// Simple in-memory cache to avoid redundant API calls
let productsCache = null;
let cacheTimestamp = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

// ------------ Helpers -------------------------------------------------------
const normalizeProducts = (raw) => {
  if (Array.isArray(raw)) return raw;
  if (raw && typeof raw === 'object') {
    if (Array.isArray(raw.data)) return raw.data;
    if (Array.isArray(raw.products)) return raw.products;
  }
  console.warn('Unexpected API response structure:', raw);
  return [];
};

// ------------ Public API ----------------------------------------------------
export const apiService = {
  async getProducts() {
    // Check cache first
    const now = Date.now();
    if (productsCache && (now - cacheTimestamp) < CACHE_DURATION) {
      return productsCache;
    }
    
    // Validate API URL presence
    if (!API_URL) {
      console.error('VITE_API_URL is not defined. Create a .env with VITE_API_URL=<your_url> and restart the dev server.');
      return [];
    }

    const res = await fetch(API_URL, { headers: { Accept: 'application/json' } });
    if (!res.ok) throw new Error(`API error ${res.status}`);
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      const text = await res.text();
      console.error('API did not return JSON. First 200 chars:', text.slice(0, 200));
      return [];
    }
    const json = await res.json();
    const products = normalizeProducts(json);
    
    // Update cache
    productsCache = products;
    cacheTimestamp = now;
    
    return products;
  },

  async getProduct(id) {
    const products = await this.getProducts();
    return products.find((p) => String(p.id) === String(id)) || null;
  },

  async searchProducts(query) {
    const term = query.toLowerCase();
    const products = await this.getProducts();
    return products.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        (p.category || '').toLowerCase().includes(term)
    );
  },

  async getCategories() {
    const products = await this.getProducts();
    return [...new Set(products.map((p) => p.category))];
  },
};

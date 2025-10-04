import { useState, useMemo } from "react";
import Header from "@/components/Header.jsx";
import HeroSection from "@/components/HeroSection.jsx";
import ProductFilters from "@/components/ProductFilters.jsx";
import ProductCard from "@/components/ProductCard.jsx";
import Footer from "@/components/Footer.jsx";
import { LoadingSpinner } from "@/components/LoadingSpinner.jsx";
import { ErrorMessage } from "@/components/ErrorMessage.jsx";
import { useProducts, useCategories } from "@/hooks/useProducts";
import ProductGridSkeleton from "@/components/ProductGridSkeleton.jsx";

const Index = () => {
  const [searchValue, setSearchValue] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("name");
  const [showAvailable, setShowAvailable] = useState(false);

  // Fetch data from API
  const { data: products = [], isLoading: productsLoading, error: productsError, refetch: refetchProducts } = useProducts();
  const { data: categories = [], isLoading: categoriesLoading, error: categoriesError, refetch: refetchCategories } = useCategories();

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = products;

    // Filter by search
    if (searchValue) {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(searchValue.toLowerCase()) ||
        product.description.toLowerCase().includes(searchValue.toLowerCase())
      );
    }

    // Filter by category
    if (selectedCategory !== "all") {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by availability
    if (showAvailable) {
      filtered = filtered.filter(product => product.status === "available");
    }

    // Sort products
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
        default:
          return a.title.localeCompare(b.title, 'ar');
      }
    });

    return filtered;
  }, [products, searchValue, selectedCategory, sortBy, showAvailable]);

  // Loading state
  if (productsLoading || categoriesLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
        <HeroSection />
        <div className="container mx-auto px-4 py-8">
          <ProductGridSkeleton />
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (productsError && !products.length) {
    return (
      <div className="min-h-screen bg-background">
        <Header 
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
        <HeroSection />
        <div className="container mx-auto px-4 py-16">
          <ErrorMessage 
            message="Failed to load products. Please try again."
            onRetry={refetchProducts}
          />
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />
      
      <HeroSection />
      
      {categoriesError && (
        <div className="container mx-auto px-4 py-2">
          <ErrorMessage 
            message="Failed to load categories"
            onRetry={refetchCategories}
          />
        </div>
      )}
      
      <ProductFilters
        categories={categories}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        sortBy={sortBy}
        onSortChange={setSortBy}
        showAvailable={showAvailable}
        onAvailabilityToggle={() => setShowAvailable(!showAvailable)}
      />

      <main id="products" className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6" dir="rtl">
          <h2 className="text-2xl font-bold text-foreground">
            {selectedCategory === "all" ? "جميع المنتجات" : selectedCategory}
          </h2>
          <p className="text-muted-foreground">
            {filteredProducts.length}{filteredProducts.length>1?"منتجات":"منتج"} 
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              لم يتم العثور على منتجات
            </h3>
            <p className="text-muted-foreground">
              جرب تغيير الفلاتر أو البحث عن شيء آخر
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="animate-in fade-in-50 slide-in-from-bottom-2 duration-500"
                style={{ animationDelay: `${idx * 60}ms` }}
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};

export default Index;

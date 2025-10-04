import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const ProductFilters = ({
  categories,
  selectedCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  showAvailable,
  onAvailabilityToggle
}) => {
  return (
    <div className="bg-card border-b border-border p-4" dir="rtl">
      <div className="container mx-auto">
        <div className="flex flex-wrap items-center gap-4 justify-between">
          {/* Categories */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-foreground">التصنيفات:</span>
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-[80vw] md:max-w-none md:flex-wrap md:overflow-visible py-1">
              <Button
                variant={selectedCategory === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => onCategoryChange("all")}
                className="rounded-full"
              >
                الكل
              </Button>
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => onCategoryChange(category)}
                  className="rounded-full"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center gap-4">
            {/* Availability Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant={showAvailable ? "default" : "outline"}
                size="sm"
                onClick={onAvailabilityToggle}
                className="rounded-full"
              >
                المتوفر فقط
              </Button>
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-foreground">ترتيب:</span>
              <Select value={sortBy} onValueChange={onSortChange}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="name">حسب الاسم</SelectItem>
                  <SelectItem value="price-low">السعر: الأقل أولاً</SelectItem>
                  <SelectItem value="price-high">السعر: الأعلى أولاً</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;

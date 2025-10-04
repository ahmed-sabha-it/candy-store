import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const Header = ({ onSearchChange, searchValue }) => {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="text-xl md:text-2xl">🍭</div>
            <h1 className="text-lg md:text-2xl font-bold bg-gradient-candy bg-clip-text text-transparent">
              متجر الحلويات
            </h1>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-lg   mx-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="ابحث عن الحلويات..."
                value={searchValue}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-20  bg-card border-border focus:ring-candy-pink"
                dir="rtl"
                name="search"
                style={{height:"50px"}}
              />
            </div>
          </div>

       
        </div>
      </div>
    </header>
  );
};

export default Header;

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Eye } from "lucide-react";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const ProductCard = ({ product }) => {
  const isOutOfStock = product.status === "out-of-stock";

  const [imgLoaded, setImgLoaded] = useState(false);
  return (
    <Card className={`group overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-700 ease-out hover:-translate-y-2 hover:scale-[1.02] ${isOutOfStock ? 'opacity-60' : ''}`} dir="rtl">
      <div className="relative">
        <div className="aspect-square overflow-hidden relative">
          <img
            src={product.image_url}
            alt={product.title}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={(e) => {
              const target = e.currentTarget;
              if (target.src !== "/placeholder.svg") target.src = "/placeholder.svg";
              setImgLoaded(true);
            }}
            className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 ${isOutOfStock ? 'grayscale' : ''}`}
          />
          {!imgLoaded && <Skeleton className="absolute inset-0" />}
        </div>

        {/* Overlay gradient */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/40 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Status Badge */}
        {isOutOfStock && (
          <Badge variant="destructive" className="absolute top-2 right-2">
            غير متوفر
          </Badge>
        )}

        {/* Price pill */}
        <div className="absolute bottom-3 right-3 rounded-full bg-background/80 backdrop-blur px-3 py-1 text-primary font-semibold shadow-soft">
          {`${product.price} ل.س `}
        </div>

        {/* Quick View */}
        <Dialog>
          <DialogTrigger asChild>
            <Button
              size="icon"
              variant="secondary"
              className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-all duration-300 bg-background/80 backdrop-blur hover:bg-background"
              aria-label="عرض سريع"
            >
              <Eye className="h-4 w-4" />
            </Button>
          </DialogTrigger>
          <DialogContent dir="rtl">
            <DialogHeader>
              <DialogTitle>{product.title}</DialogTitle>
              <DialogDescription>{product.category} • {product.price} ل.س</DialogDescription>
            </DialogHeader>
            <div className="space-y-3">
              <div className="aspect-square overflow-hidden rounded-md">
                <img src={product.image_url} alt={product.title} className="w-full h-full object-cover" />
              </div>
              <p className="text-sm text-muted-foreground">{product.description}</p>
            </div>
          </DialogContent>
        </Dialog>

      </div>

      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="flex items-start justify-between">
            <h3 className="font-semibold text-foreground line-clamp-2" dir="rtl">
              {product.title}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {product.category}
            </Badge>
          </div>
          
          <p className="text-sm text-muted-foreground line-clamp-2" dir="rtl">
            {product.description}
          </p>
          
          <div className="pt-2" />
        </div>
      </CardContent>
    </Card>
  );
};

export default ProductCard;

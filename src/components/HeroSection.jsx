import { Button } from "@/components/ui/button";
import { ArrowDown } from "lucide-react";
import heroImage from "@/assets/hero-candy.jpg";

const HeroSection = () => {
  return (
    <section className="relative h-[60vh]  overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent" />
      </div>
      
      <div className="relative container  mx-auto px-4 h-full flex items-center justify-center">
        <div className="max-w-2xl  space-y-6 animate-in fade-in-50 slide-in-from-bottom-4 duration-700" dir="rtl">
        <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight md:leading-[1.2]">
  أحلى الحلويات
  <span className="block bg-gradient-candy bg-clip-text text-transparent" style={{height:"80px"}}>
    في مكان واحد
  </span>
</h1>

          
          <p className="text-xl text-muted-foreground  leading-relaxed">
            اكتشف مجموعتنا الرائعة من الشوكولاتة الفاخرة، المارشميللو الطري، 
            والحلويات اللذيذة التي ستسعد قلبك وتحلي يومك.
          </p>
          
          <div className="flex gap-4">
            <Button asChild size="lg" className="bg-gradient-candy hover:shadow-candy text-lg px-8">
              <a href="#products">تسوق الآن</a>
            </Button>
          
          </div>
        </div>
      </div>
      
      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;

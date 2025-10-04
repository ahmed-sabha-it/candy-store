import { Facebook, Instagram, Twitter, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  return (
    <footer className="bg-muted border-t border-border mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Store Info */}
          <div className="space-y-4" dir="rtl">
            <div className="flex items-center space-x-2 space-x-reverse">
              <div className="text-2xl">🍭</div>
              <h3 className="text-xl font-bold">متجر الحلويات</h3>
            </div>
            <p className="text-muted-foreground">
              متخصصون في تقديم أجود أنواع الحلويات والشوكولاتة الفاخرة 
              من أفضل المصادر العالمية لإسعاد عملائنا الكرام.
            </p>
            <div className="flex space-x-2 space-x-reverse">
              <a
                href="https://www.facebook.com/CandyStore"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon">
                  <Facebook className="h-4 w-4" />
                </Button>
              </a>
              <a
                href="https://www.instagram.com/CandyStore"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon">
                  <Instagram className="h-4 w-4" />
                </Button>
              </a>
              <a
                href="https://twitter.com/CandyStore"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="icon">
                  <Twitter className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4" dir="rtl">
            <h4 className="text-lg font-semibold">تواصل معنا</h4>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 space-x-reverse" dir="ltr">
                <Phone className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground" dir="ltr">099</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <Mail className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">info@candystore.sa</span>
              </div>
              <div className="flex items-center space-x-3 space-x-reverse">
                <MapPin className="h-5 w-5 text-primary" />
                <span className="text-muted-foreground">بانياس، طرطوس، سوريا</span>
              </div>
            </div>
          </div>

          {/* Store Hours */}
          <div className="space-y-4" dir="rtl">
            <h4 className="text-lg font-semibold">ساعات العمل</h4>
            <div className="space-y-2 text-muted-foreground">
              <div className="flex justify-between">
                <span>السبت - الخميس</span>
                <span>9:00 ص - 11:00 م</span>
              </div>
              <div className="flex justify-between">
                <span>الجمعة</span>
                <span>2:00 م - 11:00 م</span>
              </div>
            </div>
            <div className="text-sm text-muted-foreground bg-candy-peach p-3 rounded-lg">
              ✨ جميع منتجاتنا طازجة ومصورة من المحل مباشرة
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
          <p>   متجر الحلويات. جميع الحقوق محفوظة. { new Date().getFullYear()}©</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

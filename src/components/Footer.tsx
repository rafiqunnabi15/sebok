import { Heart, Leaf } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-muted/50 border-t border-border mt-auto">
      <div className="mobile-container md:max-w-4xl py-8">
        {/* Silk Industry Section */}
        <div className="bg-card rounded-2xl p-5 card-shadow mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <h4 className="font-semibold text-foreground">Silk Industry Revival</h4>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">
            রাজশাহীর ঐতিহ্যবাহী রেশম শিল্প পুনরুদ্ধার প্রকল্প চলমান। নতুন প্রশিক্ষণ কেন্দ্র শীঘ্রই উদ্বোধন হবে।
          </p>
        </div>

        <div className="flex flex-col items-center gap-3 text-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>Built with</span>
            <Heart className="w-4 h-4 text-emergency" />
            <span>for Rajshahi-2</span>
          </div>
          <p className="text-xs text-muted-foreground">
            © 2024 Sebok - সেবক | Dr. Mohammad Jahangir MP Office
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

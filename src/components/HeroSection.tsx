import heroImage from "@/assets/hero-beauty.jpg";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";

interface HeroSectionProps {
  onShopNow: () => void;
}

const HeroSection = ({ onShopNow }: HeroSectionProps) => {
  return (
    <section className="hero-section relative overflow-hidden">
      <div className="container mx-auto px-4 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Text Content */}
          <div className="space-y-6 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">New Arrivals</span>
            </div>
            
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
              Discover Your
              <span className="block text-primary">Perfect Glow</span>
            </h2>
            
            <p className="text-lg text-muted-foreground max-w-md">
              Explore our curated collection of premium beauty products. From skincare essentials to glamorous makeup – find everything you need to shine.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <Button
                onClick={onShopNow}
                size="lg"
                className="btn-primary px-8 py-6 text-base font-semibold rounded-full"
              >
                Shop Now
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="px-8 py-6 text-base font-semibold rounded-full border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                View Offers
              </Button>
            </div>

            {/* Stats */}
            <div className="flex gap-8 pt-4">
              <div>
                <p className="font-serif text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Products</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-foreground">50+</p>
                <p className="text-sm text-muted-foreground">Brands</p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-foreground">4.9★</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-hover">
              <img
                src={heroImage}
                alt="Beauty products collection"
                className="w-full h-auto object-cover aspect-[4/3]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
            </div>
            
            {/* Floating badge */}
            <div className="absolute -bottom-4 -left-4 bg-card p-4 rounded-2xl shadow-card animate-slide-up">
              <p className="text-sm text-muted-foreground">Up to</p>
              <p className="font-serif text-2xl font-bold text-primary">40% OFF</p>
              <p className="text-xs text-muted-foreground">on select items</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

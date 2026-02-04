import heroImage from "@/assets/hero-beauty.jpg";
import { Button } from "@/components/ui/button";
import { Sparkles, ArrowRight, ShieldCheck, Award } from "lucide-react";

interface HeroSectionProps {
  onShopNow: () => void;
}

const HeroSection = ({ onShopNow }: HeroSectionProps) => {
  return (
    <section className="relative min-h-[85vh] flex items-center pt-24 pb-12 overflow-hidden bg-[#fffafa]">
      {/* Decorative Background Elements for the Screenshot */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-pink-50/50 rounded-l-[100px] -z-10" />
      <div className="absolute top-20 left-10 w-32 h-32 bg-rose-100/40 blur-3xl rounded-full -z-10" />

      <div className="container mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rose-50 border border-rose-100 rounded-full">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span className="text-xs font-bold tracking-widest text-rose-600 uppercase">
                Winter Glow Collection 2026
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                Reveal Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-600 to-pink-500 italic">
                  Radiant Beauty
                </span>
              </h2>
              <p className="text-lg text-slate-600 max-w-lg leading-relaxed">
                Experience luxury skincare and professional makeup curated for
                the modern woman. Dermatologically tested products that
                celebrate your unique skin.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={onShopNow}
                className="bg-rose-600 hover:bg-rose-700 text-white px-10 py-7 text-base font-bold rounded-full shadow-lg shadow-rose-200 transition-all hover:scale-105"
              >
                Shop Collection <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
              <Button
                variant="outline"
                className="px-10 py-7 text-base font-bold rounded-full border-2 border-slate-200 text-slate-700 hover:bg-slate-50 transition-all"
              >
                View Offers
              </Button>
            </div>

            {/* Trust Badges - Very important for E-commerce screenshots */}
            <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-rose-100">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-rose-500" />
                <span className="text-sm font-medium text-slate-500">
                  Vegan & Organic
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-rose-500" />
                <span className="text-sm font-medium text-slate-500">
                  Dermatologist Approved
                </span>
              </div>
            </div>

            {/* Stats */}
            <div className="flex gap-10">
              <div>
                <p className="font-serif text-3xl font-bold text-slate-900">
                  12k+
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Happy Clients
                </p>
              </div>
              <div>
                <p className="font-serif text-3xl font-bold text-slate-900">
                  4.9/5
                </p>
                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  Customer Review
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image Section with Overlays */}
          <div className="relative group">
            {/* The Main Image Frame */}
            <div className="relative z-10 rounded-[40px] overflow-hidden border-[12px] border-white shadow-2xl transition-transform duration-500 hover:-rotate-1">
              <img
                src={heroImage}
                alt="Luxury Beauty Model"
                className="w-full h-[600px] object-cover scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-rose-900/20 to-transparent" />
            </div>
            {/* Product Card Overlay - Featuring a real luxury product image */}
            <div className="absolute bottom-10 -left-10 z-20 bg-white/95 backdrop-blur-sm p-3 rounded-2xl shadow-2xl border border-white/50 flex items-center gap-4 max-w-[240px]">
              <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border border-rose-50 shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=200&h=200"
                  alt="Cranberry Glow Serum"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-0.5">
                <p className="text-[11px] font-bold text-slate-800 leading-tight">
                  Cranberry Glow Serum
                </p>
                <div className="flex items-center gap-1">
                  <span className="text-[10px] text-rose-500 font-bold">
                    Best Seller
                  </span>
                  <span className="text-[10px] text-amber-400">★★★★★</span>
                </div>
                <p className="text-[10px] text-slate-400 font-medium">
                  1.2k+ reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

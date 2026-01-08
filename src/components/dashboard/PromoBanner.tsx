import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, AlertTriangle, Gift, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface Banner {
  id: number;
  type: "promo" | "alert" | "info";
  title: string;
  description: string;
  bgClass: string;
  icon: typeof Gift;
}

const banners: Banner[] = [
  {
    id: 1,
    type: "promo",
    title: "Earn Extra 2% Commission!",
    description: "On all AEPS transactions this week. Limited time offer.",
    bgClass: "bg-gradient-to-r from-accent to-accent/80",
    icon: Gift,
  },
  {
    id: 2,
    type: "alert",
    title: "SBI Mini Statement Down",
    description: "SBI mini statement service temporarily unavailable. Try after 2 hours.",
    bgClass: "bg-gradient-to-r from-warning to-warning/80",
    icon: AlertTriangle,
  },
  {
    id: 3,
    type: "info",
    title: "Your Monthly Stats",
    description: "You've earned ₹12,450 in commission this month. Keep growing!",
    bgClass: "bg-gradient-to-r from-primary to-primary/80",
    icon: TrendingUp,
  },
];

export function PromoBanner() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const goTo = (index: number) => {
    setCurrentIndex(index);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % banners.length);
  };

  const current = banners[currentIndex];
  const Icon = current.icon;

  return (
    <div className="relative overflow-hidden rounded-2xl mb-6 animate-fade-in">
      <div className={cn("p-6 text-primary-foreground", current.bgClass)}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary-foreground/20 rounded-xl">
              <Icon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg">{current.title}</h3>
              <p className="text-primary-foreground/80 text-sm">{current.description}</p>
            </div>
          </div>
          
          <div className="hidden sm:flex items-center gap-2">
            <button 
              onClick={prev}
              className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={next}
              className="p-2 hover:bg-primary-foreground/10 rounded-full transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Dots Indicator */}
        <div className="flex justify-center gap-2 mt-4">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => goTo(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-all",
                index === currentIndex 
                  ? "bg-primary-foreground w-6" 
                  : "bg-primary-foreground/40 hover:bg-primary-foreground/60"
              )}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

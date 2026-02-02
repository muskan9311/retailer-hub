import { useState, useEffect } from "react";
import { Search, Bell, Menu, Moon, Sun } from "lucide-react";
import { Link } from "react-router-dom";
import { WalletWidget } from "./WalletWidget";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface HeaderProps {
  onMenuClick?: () => void;
}

export function Header({ onMenuClick }: HeaderProps) {
  const [isDark, setIsDark] = useState(() => {
    return document.documentElement.classList.contains("dark");
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <header className="sticky-wallet">
      <div className="flex items-center justify-between px-4 py-3 gap-4">
        {/* Mobile Menu Button */}
        <Button 
          variant="ghost" 
          size="icon"
          className="md:hidden"
          onClick={onMenuClick}
        >
          <Menu className="w-5 h-5" />
        </Button>

        {/* Mobile Logo */}
        <div className="flex md:hidden items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">RP</span>
          </div>
        </div>

        {/* Search Bar - Desktop */}
        <div className="hidden md:flex flex-1 max-w-md">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search services, transactions..." 
              className="pl-10 bg-muted/50 border-transparent focus:border-primary"
            />
          </div>
        </div>

        {/* Wallet Widget - Desktop */}
        <div className="hidden lg:block">
          <WalletWidget mainBalance={45230} aepsBalance={12500} />
        </div>

        {/* Mobile Wallet Summary */}
        <Link to="/wallet" className="lg:hidden flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="text-right">
            <p className="text-[10px] text-muted-foreground uppercase">Balance</p>
            <p className="text-sm font-bold text-primary">₹45,230</p>
          </div>
        </Link>

        {/* Dark Mode Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDark(!isDark)}
          className="hidden sm:flex"
        >
          {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
        </Button>

        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative" asChild>
          <Link to="/notifications">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
          </Link>
        </Button>
      </div>

      {/* Mobile Search */}
      <div className="md:hidden px-4 pb-3">
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search..." 
            className="pl-10 bg-muted/50 border-transparent text-sm"
          />
        </div>
      </div>
    </header>
  );
}

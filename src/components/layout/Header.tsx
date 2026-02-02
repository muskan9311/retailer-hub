import { useState, useEffect } from "react";
import { Search, Bell, Menu, Moon, Sun, Wallet, ChevronRight } from "lucide-react";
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
      {/* Desktop Header */}
      <div className="hidden md:flex items-center justify-between px-4 py-3 gap-4">
        {/* Search Bar - Desktop */}
        <div className="flex flex-1 max-w-md">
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

        {/* Dark Mode Toggle */}
        <Button
          variant="ghost"
          size="icon"
          onClick={() => setIsDark(!isDark)}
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

      {/* Mobile Header */}
      <div className="md:hidden">
        {/* Top Row - Logo, Actions */}
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={onMenuClick}
            >
              <Menu className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-sm">
                <span className="text-primary-foreground font-bold text-sm">RP</span>
              </div>
              <div className="hidden xs:block">
                <p className="text-xs text-muted-foreground">Welcome back</p>
                <p className="text-sm font-semibold leading-tight">Retailer</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setIsDark(!isDark)}
            >
              {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </Button>
            <Button variant="ghost" size="icon" className="relative h-9 w-9" asChild>
              <Link to="/notifications">
                <Bell className="w-4 h-4" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Wallet Card - Mobile */}
        <div className="px-4 pb-3">
          <Link
            to="/wallet"
            className="flex items-center justify-between p-3 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent rounded-xl border border-primary/20 hover:border-primary/40 transition-all"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Wallet className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Wallet Balance</p>
                <p className="text-lg font-bold text-foreground">₹45,230</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="text-right">
                <p className="text-[10px] text-muted-foreground">AEPS</p>
                <p className="text-sm font-semibold text-primary">₹12,500</p>
              </div>
              <ChevronRight className="w-4 h-4 text-muted-foreground" />
            </div>
          </Link>
        </div>

        {/* Search Bar - Mobile */}
        <div className="px-4 pb-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search services..."
              className="pl-10 bg-muted/50 border-transparent text-sm h-10 rounded-xl"
            />
          </div>
        </div>
      </div>
    </header>
  );
}

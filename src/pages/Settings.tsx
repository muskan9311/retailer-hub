import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Settings as SettingsIcon,
  Moon,
  Sun,
  Bell,
  Shield,
  Smartphone,
  Globe,
  Volume2,
  Eye,
  Lock,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SettingItemProps {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}

function SettingItem({ icon: Icon, title, description, children }: SettingItemProps) {
  return (
    <div className="flex items-center justify-between py-3 sm:py-4 border-b border-border last:border-0 gap-3">
      <div className="flex items-start gap-2 sm:gap-3 min-w-0 flex-1">
        <div className="p-1.5 sm:p-2 bg-muted rounded-lg flex-shrink-0">
          <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
        </div>
        <div className="min-w-0">
          <p className="font-medium text-foreground text-sm sm:text-base">{title}</p>
          <p className="text-xs sm:text-sm text-muted-foreground truncate">{description}</p>
        </div>
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

export default function Settings() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("system");
  const [notifications, setNotifications] = useState({
    push: true,
    email: true,
    sms: false,
    transactions: true,
    promotions: false,
    alerts: true,
  });
  const [security, setSecurity] = useState({
    biometric: true,
    twoFactor: false,
    sessionTimeout: "30",
  });
  const [language, setLanguage] = useState("en");

  const handleThemeChange = (newTheme: "light" | "dark" | "system") => {
    setTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else if (newTheme === "light") {
      document.documentElement.classList.remove("dark");
    } else {
      // System preference
      if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  };

  return (
    <MainLayout>
      <div className="w-full max-w-3xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="p-2 bg-accent/10 rounded-xl">
            <SettingsIcon className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">Settings</h1>
            <p className="text-sm sm:text-base text-muted-foreground">Manage your app preferences</p>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Sun className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            Appearance
          </h2>

          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Theme</Label>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              {[
                { value: "light", label: "Light", icon: Sun },
                { value: "dark", label: "Dark", icon: Moon },
                { value: "system", label: "System", icon: Smartphone },
              ].map((option) => {
                const Icon = option.icon;
                return (
                  <button
                    key={option.value}
                    onClick={() => handleThemeChange(option.value as "light" | "dark" | "system")}
                    className={cn(
                      "flex flex-col items-center gap-1.5 sm:gap-2 p-3 sm:p-4 rounded-lg sm:rounded-xl border transition-all",
                      theme === option.value
                        ? "border-accent bg-accent/5"
                        : "border-border hover:border-accent/50"
                    )}
                  >
                    <Icon className={cn(
                      "w-5 h-5 sm:w-6 sm:h-6",
                      theme === option.value ? "text-accent" : "text-muted-foreground"
                    )} />
                    <span className="text-xs sm:text-sm font-medium">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Bell className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            Notifications
          </h2>

          <div className="space-y-1">
            <SettingItem
              icon={Bell}
              title="Push Notifications"
              description="Receive push notifications on your device"
            >
              <Switch
                checked={notifications.push}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, push: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Globe}
              title="Email Notifications"
              description="Receive updates via email"
            >
              <Switch
                checked={notifications.email}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, email: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Smartphone}
              title="SMS Alerts"
              description="Receive SMS for important updates"
            >
              <Switch
                checked={notifications.sms}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, sms: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Volume2}
              title="Transaction Alerts"
              description="Get notified for every transaction"
            >
              <Switch
                checked={notifications.transactions}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, transactions: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Eye}
              title="Promotional Updates"
              description="Receive offers and promotions"
            >
              <Switch
                checked={notifications.promotions}
                onCheckedChange={(checked) =>
                  setNotifications({ ...notifications, promotions: checked })
                }
              />
            </SettingItem>
          </div>
        </div>

        {/* Security */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            Security
          </h2>

          <div className="space-y-1">
            <SettingItem
              icon={Smartphone}
              title="Biometric Login"
              description="Use fingerprint or face ID to login"
            >
              <Switch
                checked={security.biometric}
                onCheckedChange={(checked) =>
                  setSecurity({ ...security, biometric: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Lock}
              title="Two-Factor Authentication"
              description="Add extra security with 2FA"
            >
              <Switch
                checked={security.twoFactor}
                onCheckedChange={(checked) =>
                  setSecurity({ ...security, twoFactor: checked })
                }
              />
            </SettingItem>

            <SettingItem
              icon={Eye}
              title="Session Timeout"
              description="Auto logout after inactivity"
            >
              <Select
                value={security.sessionTimeout}
                onValueChange={(value) =>
                  setSecurity({ ...security, sessionTimeout: value })
                }
              >
                <SelectTrigger className="w-24 sm:w-32 h-9 text-xs sm:text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="15" className="text-xs sm:text-sm">15 mins</SelectItem>
                  <SelectItem value="30" className="text-xs sm:text-sm">30 mins</SelectItem>
                  <SelectItem value="60" className="text-xs sm:text-sm">1 hour</SelectItem>
                  <SelectItem value="never" className="text-xs sm:text-sm">Never</SelectItem>
                </SelectContent>
              </Select>
            </SettingItem>
          </div>
        </div>

        {/* Language */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
          <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
            <Globe className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
            Language & Region
          </h2>

          <SettingItem
            icon={Globe}
            title="App Language"
            description="Choose your preferred language"
          >
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="w-28 sm:w-40 h-9 text-xs sm:text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en" className="text-xs sm:text-sm">English</SelectItem>
                <SelectItem value="hi" className="text-xs sm:text-sm">हिंदी</SelectItem>
                <SelectItem value="ta" className="text-xs sm:text-sm">தமிழ்</SelectItem>
                <SelectItem value="te" className="text-xs sm:text-sm">తెలుగు</SelectItem>
                <SelectItem value="mr" className="text-xs sm:text-sm">मराठी</SelectItem>
                <SelectItem value="bn" className="text-xs sm:text-sm">বাংলা</SelectItem>
              </SelectContent>
            </Select>
          </SettingItem>
        </div>

        {/* Quick Links */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border overflow-hidden">
          {[
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Help Center", href: "/support" },
            { label: "About RetailPay", href: "#" },
          ].map((link, index) => (
            <a
              key={index}
              href={link.href}
              className="flex items-center justify-between p-3 sm:p-4 hover:bg-muted/50 transition-colors border-b border-border last:border-0"
            >
              <span className="font-medium text-foreground text-sm sm:text-base">{link.label}</span>
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
            </a>
          ))}
        </div>

        {/* App Version */}
        <div className="text-center text-xs sm:text-sm text-muted-foreground py-3 sm:py-4">
          <p>RetailPay v2.1.0</p>
          <p className="text-[10px] sm:text-xs mt-1">© 2025 RetailPay. All rights reserved.</p>
        </div>
      </div>
    </MainLayout>
  );
}

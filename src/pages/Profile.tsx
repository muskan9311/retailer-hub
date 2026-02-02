import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Download, FileText, Shield, Mail, LogOut, Settings, Headphones, ChevronRight } from "lucide-react";
import { useNavigate, Link } from "react-router-dom";
import {
  ProfileHeader,
  KYCStatus,
  QuickActions,
  AccountStats,
} from "@/components/profile";

const kycItems = [
  { label: "Aadhaar Verification", value: "XXXX-XXXX-1234", status: "verified" as const },
  { label: "PAN Verification", value: "ABCDE1234F", status: "verified" as const },
  { label: "Bank Account", value: "SBI - XXXX4521", status: "pending" as const },
];

const accountStats = [
  { value: "1,247", label: "Total Transactions" },
  { value: "₹12,450", label: "This Month's Commission", valueClass: "text-success" },
  { value: "98.5%", label: "Success Rate" },
  { value: "45", label: "Days Active" },
];

export default function Profile() {
  const navigate = useNavigate();

  const quickActions = [
    { icon: Download, label: "BC Agent Certificate", onClick: () => {} },
    { icon: FileText, label: "Terms & Conditions", onClick: () => {} },
    { icon: Shield, label: "Privacy Policy", onClick: () => {} },
    { icon: Mail, label: "Raise Support Ticket", onClick: () => navigate("/support") },
  ];

  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Profile Header */}
        <ProfileHeader
          name="Rajesh Kumar"
          initials="RK"
          agentId="RP2024001234"
          phone="+91 98765 43210"
          email="rajesh.kumar@email.com"
          location="Kolkata, West Bengal"
          isKycVerified={true}
          onEditClick={() => {}}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* KYC Status */}
          <KYCStatus items={kycItems} />

          {/* Quick Actions */}
          <QuickActions actions={quickActions} />
        </div>

        {/* Account Stats */}
        <AccountStats stats={accountStats} />

        {/* Settings & Support - Mobile Navigation */}
        <div className="bg-card rounded-xl sm:rounded-2xl border border-border overflow-hidden">
          <Link
            to="/settings"
            className="flex items-center justify-between p-3 sm:p-4 hover:bg-muted/50 transition-colors border-b border-border"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/10 rounded-lg">
                <Settings className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm sm:text-base">Settings</p>
                <p className="text-xs sm:text-sm text-muted-foreground">App preferences & security</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
          </Link>
          <Link
            to="/support"
            className="flex items-center justify-between p-3 sm:p-4 hover:bg-muted/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 bg-success/10 rounded-lg">
                <Headphones className="w-4 h-4 sm:w-5 sm:h-5 text-success" />
              </div>
              <div>
                <p className="font-medium text-foreground text-sm sm:text-base">Help & Support</p>
                <p className="text-xs sm:text-sm text-muted-foreground">FAQs, contact & tickets</p>
              </div>
            </div>
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
          </Link>
        </div>

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full h-10 sm:h-11 text-sm sm:text-base text-destructive hover:text-destructive hover:bg-destructive/5"
          onClick={() => navigate("/login")}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </MainLayout>
  );
}

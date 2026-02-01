import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Download, FileText, Shield, Mail, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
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
      <div className="max-w-4xl mx-auto space-y-6">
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

        <div className="grid md:grid-cols-2 gap-6">
          {/* KYC Status */}
          <KYCStatus items={kycItems} />

          {/* Quick Actions */}
          <QuickActions actions={quickActions} />
        </div>

        {/* Account Stats */}
        <AccountStats stats={accountStats} />

        {/* Logout Button */}
        <Button
          variant="outline"
          className="w-full text-destructive hover:text-destructive hover:bg-destructive/5"
          onClick={() => navigate("/login")}
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </MainLayout>
  );
}

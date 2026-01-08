import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  User, 
  Phone, 
  Mail, 
  MapPin, 
  Shield, 
  FileText, 
  Download,
  ChevronRight,
  CheckCircle2,
  Clock,
  LogOut
} from "lucide-react";

export default function Profile() {
  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Profile Header */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground text-3xl font-bold">
              RK
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-2xl font-bold text-foreground">Rajesh Kumar</h1>
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  KYC Verified
                </Badge>
              </div>
              <p className="text-muted-foreground mb-2">BC Agent ID: RP2024001234</p>
              <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Phone className="w-4 h-4" />
                  +91 98765 43210
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="w-4 h-4" />
                  rajesh.kumar@email.com
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  Kolkata, West Bengal
                </span>
              </div>
            </div>
            <Button variant="outline">Edit Profile</Button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* KYC Status */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <Shield className="w-5 h-5 text-accent" />
              KYC Status
            </h2>

            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-xl bg-success/5 border border-success/20">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">Aadhaar Verification</p>
                    <p className="text-xs text-muted-foreground">XXXX-XXXX-1234</p>
                  </div>
                </div>
                <Badge variant="success">Verified</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-success/5 border border-success/20">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success" />
                  <div>
                    <p className="font-medium text-foreground">PAN Verification</p>
                    <p className="text-xs text-muted-foreground">ABCDE1234F</p>
                  </div>
                </div>
                <Badge variant="success">Verified</Badge>
              </div>

              <div className="flex items-center justify-between p-3 rounded-xl bg-warning/5 border border-warning/20">
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-warning" />
                  <div>
                    <p className="font-medium text-foreground">Bank Account</p>
                    <p className="text-xs text-muted-foreground">SBI - XXXX4521</p>
                  </div>
                </div>
                <Badge variant="warning">Pending</Badge>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-accent" />
              Documents & Support
            </h2>

            <div className="space-y-2">
              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Download className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">BC Agent Certificate</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">Terms & Conditions</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">Privacy Policy</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>

              <button className="w-full flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground" />
                  <span className="font-medium">Raise Support Ticket</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Account Stats */}
        <div className="bg-card rounded-2xl border border-border p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Account Statistics</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-foreground">1,247</p>
              <p className="text-sm text-muted-foreground">Total Transactions</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-success">₹12,450</p>
              <p className="text-sm text-muted-foreground">This Month's Commission</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-foreground">98.5%</p>
              <p className="text-sm text-muted-foreground">Success Rate</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-muted/50">
              <p className="text-3xl font-bold text-foreground">45</p>
              <p className="text-sm text-muted-foreground">Days Active</p>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <Button variant="outline" className="w-full text-destructive hover:text-destructive hover:bg-destructive/5">
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </Button>
      </div>
    </MainLayout>
  );
}

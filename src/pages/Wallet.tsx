import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Wallet, 
  ArrowDownRight, 
  ArrowUpRight, 
  CreditCard,
  Building,
  History,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

const walletHistory = [
  { id: 1, type: "credit", description: "Wallet Load - UPI", amount: 10000, date: "2024-01-08 14:00", balance: 45230 },
  { id: 2, type: "debit", description: "Mobile Recharge - 9876543210", amount: -299, date: "2024-01-08 13:45", balance: 35230 },
  { id: 3, type: "credit", description: "Commission - AEPS", amount: 30, date: "2024-01-08 13:30", balance: 35529 },
  { id: 4, type: "debit", description: "Electricity Bill - WBSEDCL", amount: -2500, date: "2024-01-08 13:15", balance: 35499 },
  { id: 5, type: "credit", description: "Wallet Load - Bank Transfer", amount: 20000, date: "2024-01-08 12:00", balance: 37999 },
];

const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.abs(amount));
};

export default function WalletPage() {
  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <h1 className="text-2xl font-bold text-foreground">Wallet Management</h1>

        {/* Wallet Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Main Wallet */}
          <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground rounded-2xl p-6 shadow-wallet">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm opacity-80 uppercase tracking-wider">Main Wallet</p>
                <p className="text-4xl font-bold mt-1">₹45,230</p>
              </div>
              <div className="p-3 bg-primary-foreground/20 rounded-xl">
                <Wallet className="w-6 h-6" />
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 border-0">
                <ArrowDownRight className="w-4 h-4 mr-2" />
                Add Money
              </Button>
              <Button className="flex-1 bg-primary-foreground/20 hover:bg-primary-foreground/30 border-0">
                <ArrowUpRight className="w-4 h-4 mr-2" />
                Transfer
              </Button>
            </div>
          </div>

          {/* AEPS Wallet */}
          <div className="bg-gradient-to-br from-accent via-accent to-accent/90 text-accent-foreground rounded-2xl p-6 shadow-wallet">
            <div className="flex items-start justify-between mb-6">
              <div>
                <p className="text-sm opacity-80 uppercase tracking-wider">AEPS Balance</p>
                <p className="text-4xl font-bold mt-1">₹12,500</p>
              </div>
              <div className="p-3 bg-accent-foreground/20 rounded-xl">
                <CreditCard className="w-6 h-6" />
              </div>
            </div>
            <Button className="w-full bg-accent-foreground/20 hover:bg-accent-foreground/30 border-0">
              <Building className="w-4 h-4 mr-2" />
              Move to Bank
            </Button>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-sm">Today's Earnings</span>
            </div>
            <p className="text-2xl font-bold text-success">₹542</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <ArrowDownRight className="w-4 h-4" />
              <span className="text-sm">Today's Load</span>
            </div>
            <p className="text-2xl font-bold text-foreground">₹10,000</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <ArrowUpRight className="w-4 h-4" />
              <span className="text-sm">Today's Spent</span>
            </div>
            <p className="text-2xl font-bold text-foreground">₹8,245</p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <History className="w-4 h-4" />
              <span className="text-sm">Pending Settlement</span>
            </div>
            <p className="text-2xl font-bold text-warning">₹3,200</p>
          </div>
        </div>

        {/* Add Money Section */}
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <ArrowDownRight className="w-5 h-5 text-accent" />
              Load Wallet
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Amount</Label>
                <Input type="number" placeholder="Enter amount" className="h-12" />
              </div>

              <div className="space-y-2">
                <Label>Quick Select</Label>
                <div className="grid grid-cols-3 gap-2">
                  {[1000, 2000, 5000, 10000, 20000, 50000].map((amount) => (
                    <button
                      key={amount}
                      className="amount-chip text-center"
                    >
                      ₹{amount.toLocaleString('en-IN')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Payment Method</Label>
                <div className="grid grid-cols-2 gap-2">
                  <button className="p-3 rounded-xl border border-accent bg-accent/5 text-center">
                    <span className="text-sm font-medium">UPI / QR</span>
                  </button>
                  <button className="p-3 rounded-xl border border-border hover:border-accent/50 text-center">
                    <span className="text-sm font-medium">Net Banking</span>
                  </button>
                </div>
              </div>

              <Button className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground">
                Proceed to Pay
              </Button>
            </div>
          </div>

          {/* Wallet History */}
          <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <History className="w-5 h-5 text-accent" />
              Recent Wallet Activity
            </h2>

            <div className="space-y-3">
              {walletHistory.map((item) => (
                <div 
                  key={item.id} 
                  className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "p-2 rounded-lg",
                      item.type === "credit" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                    )}>
                      {item.type === "credit" ? (
                        <ArrowDownRight className="w-4 h-4" />
                      ) : (
                        <ArrowUpRight className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{item.description}</p>
                      <p className="text-xs text-muted-foreground">{item.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={cn(
                      "font-semibold",
                      item.type === "credit" ? "text-success" : "text-foreground"
                    )}>
                      {item.type === "credit" ? "+" : ""}{formatCurrency(item.amount)}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Bal: {formatCurrency(item.balance)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4">
              View Full History
            </Button>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}

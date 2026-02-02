import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Smartphone,
  CheckCircle2,
  Loader2,
  ArrowLeft
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const operators = [
  { id: "jio", name: "Jio", color: "bg-[#0A2885]", textColor: "text-white", initial: "Jio" },
  { id: "airtel", name: "Airtel", color: "bg-[#E40000]", textColor: "text-white", initial: "A" },
  { id: "vi", name: "Vi", color: "bg-gradient-to-r from-[#FFD700] to-[#E60012]", textColor: "text-white", initial: "Vi" },
  { id: "bsnl", name: "BSNL", color: "bg-[#00843D]", textColor: "text-white", initial: "B" },
];

const quickAmounts = [99, 149, 199, 299, 399, 599];

const plans = [
  { id: 1, amount: 149, validity: "24 days", data: "1GB/day", description: "Unlimited calls + 100 SMS/day" },
  { id: 2, amount: 199, validity: "28 days", data: "1.5GB/day", description: "Unlimited calls + 100 SMS/day" },
  { id: 3, amount: 299, validity: "28 days", data: "2GB/day", description: "Unlimited calls + 100 SMS/day + Prime Lite" },
  { id: 4, amount: 399, validity: "56 days", data: "1.5GB/day", description: "Unlimited calls + 100 SMS/day" },
  { id: 5, amount: 599, validity: "84 days", data: "1.5GB/day", description: "Unlimited calls + 100 SMS/day" },
  { id: 6, amount: 749, validity: "90 days", data: "2GB/day", description: "Unlimited calls + 100 SMS/day + Prime" },
];

type Step = "input" | "plans" | "confirm" | "processing" | "success";

export default function MobileRecharge() {
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [showPlans, setShowPlans] = useState(false);

  const detectedOperator = mobileNumber.length >= 4 ? operators[0] : null;
  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const handleProceed = () => {
    if (mobileNumber.length === 10 && finalAmount > 0) {
      setStep("confirm");
    }
  };

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  const handleReset = () => {
    setMobileNumber("");
    setSelectedOperator(null);
    setSelectedAmount(null);
    setCustomAmount("");
    setStep("input");
  };

  const selectPlan = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
    setShowPlans(false);
  };

  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Mobile Recharge</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Recharge Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{finalAmount} recharge for {mobileNumber} completed
            </p>
            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{(finalAmount * 0.015).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,931</span>
              </div>
            </div>
            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Recharge
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Recharge</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Please wait while we complete your transaction...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-foreground">Mobile Recharge</h1>
              </div>

              {step === "confirm" ? (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("input")}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-2 sm:space-y-3">
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">Mobile Number</span>
                      <span className="font-medium">{mobileNumber}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">Operator</span>
                      <span className="font-medium">{detectedOperator?.name || selectedOperator}</span>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="font-bold text-base sm:text-lg">₹{finalAmount}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Confirm & Pay ₹{finalAmount}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* Mobile Number Input */}
                  <div className="space-y-2">
                    <Label htmlFor="mobile" className="text-xs sm:text-sm">Mobile Number</Label>
                    <div className="relative">
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="Enter 10 digit mobile number"
                        value={mobileNumber}
                        onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="text-base sm:text-lg h-10 sm:h-12 pr-20"
                      />
                      {detectedOperator && mobileNumber.length >= 4 && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5 sm:gap-2">
                          <div className={cn(
                            "w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center text-[8px] sm:text-[10px] font-bold",
                            detectedOperator.color,
                            detectedOperator.textColor
                          )}>
                            {detectedOperator.initial}
                          </div>
                          <span className="text-xs sm:text-sm font-medium hidden sm:inline">{detectedOperator.name}</span>
                        </div>
                      )}
                    </div>
                    {mobileNumber.length > 0 && mobileNumber.length < 10 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {10 - mobileNumber.length} more digits needed
                      </p>
                    )}
                  </div>

                  {/* Operator Selection (if not auto-detected) */}
                  {!detectedOperator && mobileNumber.length < 4 && (
                    <div className="space-y-2">
                      <Label className="text-xs sm:text-sm">Select Operator</Label>
                      <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                        {operators.map((op) => (
                          <button
                            key={op.id}
                            onClick={() => setSelectedOperator(op.id)}
                            className={cn(
                              "p-2 sm:p-3 rounded-lg sm:rounded-xl border text-center transition-all",
                              selectedOperator === op.id
                                ? "border-accent bg-accent/5"
                                : "border-border hover:border-accent/50"
                            )}
                          >
                            <div className={cn(
                              "w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-xs sm:text-sm",
                              op.color,
                              op.textColor
                            )}>
                              {op.initial}
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium mt-1.5 sm:mt-2">{op.name}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Amount Selection */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-xs sm:text-sm">Amount</Label>
                      <Button
                        variant="link"
                        className="text-accent p-0 h-auto text-xs sm:text-sm"
                        onClick={() => setShowPlans(true)}
                      >
                        Browse Plans
                      </Button>
                    </div>

                    {/* Quick Amount Chips */}
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={cn(
                            "amount-chip text-xs sm:text-sm",
                            selectedAmount === amount && "active"
                          )}
                        >
                          ₹{amount}
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="relative mt-2 sm:mt-3">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 h-10 sm:h-12 text-sm sm:text-base"
                      />
                    </div>
                  </div>

                  {/* Proceed Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={mobileNumber.length !== 10 || finalAmount <= 0}
                    onClick={handleProceed}
                  >
                    Proceed to Pay
                  </Button>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Transaction Summary</h3>

                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobile Number</span>
                    <span className="font-medium">{mobileNumber || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Operator</span>
                    <span className="font-medium">{detectedOperator?.name || selectedOperator || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-medium">{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission (1.5%)</span>
                    <span className="text-success font-medium">
                      {finalAmount > 0 ? `+₹${(finalAmount * 0.015).toFixed(2)}` : "—"}
                    </span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-sm sm:text-lg font-bold">
                    <span>Total Debit</span>
                    <span>{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-lg sm:rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Your wallet balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Plans Modal */}
        <Dialog open={showPlans} onOpenChange={setShowPlans}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Browse Plans - {detectedOperator?.name || "Jio"}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3 mt-4">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => selectPlan(plan.amount)}
                  className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all text-left"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary">{plan.validity}</Badge>
                      <Badge variant="secondary">{plan.data}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-foreground">₹{plan.amount}</p>
                  </div>
                </button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}

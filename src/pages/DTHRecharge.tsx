import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Tv,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  User,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

const operators = [
  { id: "tataplay", name: "Tata Play", color: "bg-[#6B3FA0]", textColor: "text-white", initial: "TP" },
  { id: "airtel", name: "Airtel Digital TV", color: "bg-[#E40000]", textColor: "text-white", initial: "A" },
  { id: "dishtv", name: "Dish TV", color: "bg-[#F15A22]", textColor: "text-white", initial: "D" },
  { id: "d2h", name: "Videocon d2h", color: "bg-[#0066B3]", textColor: "text-white", initial: "d2h" },
  { id: "sundirect", name: "Sun Direct", color: "bg-[#FFB800]", textColor: "text-black", initial: "SD" },
];

const quickAmounts = [149, 199, 299, 349, 449, 599];

const plans = [
  { id: 1, name: "Hindi Lite", amount: 153, validity: "28 days", channels: "140+ Channels", description: "Basic Hindi entertainment pack" },
  { id: 2, name: "Hindi Smart", amount: 254, validity: "28 days", channels: "200+ Channels", description: "Popular Hindi channels with sports" },
  { id: 3, name: "Hindi Super", amount: 349, validity: "28 days", channels: "280+ Channels", description: "All Hindi channels with HD" },
  { id: 4, name: "South Combo", amount: 299, validity: "28 days", channels: "180+ Channels", description: "Tamil, Telugu, Kannada, Malayalam" },
  { id: 5, name: "Sports Pack", amount: 399, validity: "28 days", channels: "15+ Channels", description: "All sports channels in HD" },
  { id: 6, name: "Premium HD", amount: 599, validity: "28 days", channels: "350+ Channels", description: "All channels with premium HD content" },
];

interface CustomerDetails {
  name: string;
  subscriberId: string;
  planName: string;
  balance: number;
  monthlyCharge: number;
  expiryDate: string;
  status: "active" | "inactive";
}

type Step = "input" | "fetching" | "recharge" | "confirm" | "processing" | "success";

export default function DTHRecharge() {
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [subscriberId, setSubscriberId] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails | null>(null);
  const [showPlans, setShowPlans] = useState(false);

  const selectedOperatorDetails = operators.find((op) => op.id === selectedOperator);
  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const isFormValid = () => {
    return selectedOperator && subscriberId.length >= 10;
  };

  const handleFetchDetails = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setCustomerDetails({
          name: "Rajesh Verma",
          subscriberId: subscriberId,
          planName: "Hindi Smart HD",
          balance: 45,
          monthlyCharge: 299,
          expiryDate: "05 Feb 2025",
          status: "active",
        });
        setStep("recharge");
      }, 1500);
    }
  };

  const handleProceed = () => {
    if (finalAmount > 0) {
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
    setSelectedOperator(null);
    setSubscriberId("");
    setSelectedAmount(null);
    setCustomAmount("");
    setStep("input");
    setCustomerDetails(null);
  };

  const selectPlan = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount("");
    setShowPlans(false);
  };

  const commission = finalAmount * 0.02;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">DTH Recharge</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Recharge Successful!</h2>
            <p className="text-muted-foreground mb-6">
              ₹{finalAmount} recharged for {customerDetails?.name}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">DTH{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Operator</span>
                <span className="font-medium">{selectedOperatorDetails?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Subscriber ID</span>
                <span className="font-mono font-medium">{subscriberId}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,931</span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset}>
                New Recharge
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Processing Recharge</h2>
            <p className="text-muted-foreground">Connecting to {selectedOperatorDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Customer Details</h2>
            <p className="text-muted-foreground">Verifying subscriber ID with {selectedOperatorDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Tv className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">DTH Recharge</h1>
                  <p className="text-sm text-muted-foreground">Recharge your DTH connection instantly</p>
                </div>
              </div>

              {step === "confirm" ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("recharge")}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Customer Name</span>
                      <span className="font-medium">{customerDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Subscriber ID</span>
                      <span className="font-mono font-medium">{subscriberId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Operator</span>
                      <span className="font-medium">{selectedOperatorDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="font-bold text-lg">₹{finalAmount}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    onClick={handleConfirm}
                  >
                    Confirm & Pay ₹{finalAmount}
                  </Button>
                </div>
              ) : step === "recharge" ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("input");
                      setCustomerDetails(null);
                    }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change subscriber
                  </button>

                  {/* Customer Details Card */}
                  <div className="bg-muted/50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold">{customerDetails?.name}</p>
                          <p className="text-sm text-muted-foreground font-mono">{customerDetails?.subscriberId}</p>
                        </div>
                      </div>
                      <Badge variant={customerDetails?.status === "active" ? "success" : "destructive"}>
                        {customerDetails?.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Current Plan</p>
                        <p className="font-medium">{customerDetails?.planName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Monthly Charge</p>
                        <p className="font-medium">₹{customerDetails?.monthlyCharge}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Valid Till</p>
                        <p className="font-medium flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {customerDetails?.expiryDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label>Recharge Amount</Label>
                      <Button
                        variant="link"
                        className="text-accent p-0 h-auto"
                        onClick={() => setShowPlans(true)}
                      >
                        Browse Plans
                      </Button>
                    </div>

                    {/* Quick Amount Chips */}
                    <div className="flex flex-wrap gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={cn(
                            "amount-chip",
                            selectedAmount === amount && "active"
                          )}
                        >
                          ₹{amount}
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="relative mt-3">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 h-12"
                      />
                    </div>
                  </div>

                  {/* Proceed Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={finalAmount <= 0}
                    onClick={handleProceed}
                  >
                    Proceed to Pay
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Operator Selection */}
                  <div className="space-y-2">
                    <Label>Select Operator</Label>
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                      {operators.map((op) => (
                        <button
                          key={op.id}
                          onClick={() => setSelectedOperator(op.id)}
                          className={cn(
                            "p-3 rounded-xl border text-center transition-all",
                            selectedOperator === op.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-xs",
                            op.color,
                            op.textColor
                          )}>
                            {op.initial}
                          </div>
                          <p className="text-xs font-medium mt-2 truncate">{op.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Subscriber ID Input */}
                  <div className="space-y-2">
                    <Label htmlFor="subscriberId">Subscriber ID / Customer ID</Label>
                    <Input
                      id="subscriberId"
                      type="text"
                      placeholder="Enter your subscriber ID"
                      value={subscriberId}
                      onChange={(e) => setSubscriberId(e.target.value.replace(/\D/g, "").slice(0, 14))}
                      className="text-lg h-12 font-mono"
                    />
                    {subscriberId.length > 0 && subscriberId.length < 10 && (
                      <p className="text-sm text-muted-foreground">
                        {10 - subscriberId.length} more digits needed
                      </p>
                    )}
                  </div>

                  {/* Fetch Details Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchDetails}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Fetch Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Subscriber ID can be found on your set-top box, viewing card, or monthly bill.
                      It is usually 10-14 digits long.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Recharge Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Operator</span>
                    <span className="font-medium">{selectedOperatorDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subscriber ID</span>
                    <span className="font-mono font-medium">{subscriberId || "—"}</span>
                  </div>
                  {customerDetails && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Customer Name</span>
                      <span className="font-medium">{customerDetails.name}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-medium">{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission (2%)</span>
                    <span className="text-success font-medium">
                      {finalAmount > 0 ? `+₹${commission.toFixed(2)}` : "—"}
                    </span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Debit</span>
                    <span>{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                </div>

                <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                {customerDetails && customerDetails.balance < 50 && (
                  <div className="mt-4 p-3 bg-warning/10 rounded-xl text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-warning" />
                    <p className="text-warning-foreground">
                      Account balance is low (₹{customerDetails.balance}). Recharge soon to avoid service interruption.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Plans Modal */}
        <Dialog open={showPlans} onOpenChange={setShowPlans}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Browse Plans - {selectedOperatorDetails?.name}</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3 mt-4">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => selectPlan(plan.amount)}
                  className="flex items-center justify-between p-4 rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all text-left"
                >
                  <div>
                    <p className="font-semibold mb-1">{plan.name}</p>
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="secondary">{plan.validity}</Badge>
                      <Badge variant="secondary">{plan.channels}</Badge>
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

import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Fingerprint,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Banknote,
  Search,
  FileText,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const banks = [
  { id: "sbi", name: "State Bank of India", shortName: "SBI" },
  { id: "pnb", name: "Punjab National Bank", shortName: "PNB" },
  { id: "bob", name: "Bank of Baroda", shortName: "BOB" },
  { id: "canara", name: "Canara Bank", shortName: "Canara" },
  { id: "union", name: "Union Bank of India", shortName: "Union" },
  { id: "indian", name: "Indian Bank", shortName: "Indian" },
  { id: "boi", name: "Bank of India", shortName: "BOI" },
  { id: "central", name: "Central Bank of India", shortName: "Central" },
];

const serviceTypes = [
  {
    id: "withdrawal",
    name: "Cash Withdrawal",
    icon: Banknote,
    description: "Withdraw cash using Aadhaar",
    commission: "0.50%",
  },
  {
    id: "balance",
    name: "Balance Inquiry",
    icon: Search,
    description: "Check account balance",
    commission: "₹2",
  },
  {
    id: "statement",
    name: "Mini Statement",
    icon: FileText,
    description: "Get last 5 transactions",
    commission: "₹3",
  },
];

const quickAmounts = [500, 1000, 2000, 3000, 5000, 10000];

type Step = "input" | "biometric" | "processing" | "success";
type ServiceType = "withdrawal" | "balance" | "statement";

export default function AEPS() {
  const [selectedService, setSelectedService] = useState<ServiceType>("withdrawal");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [biometricStatus, setBiometricStatus] = useState<"waiting" | "scanning" | "success">("waiting");

  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);
  const selectedBankDetails = banks.find((b) => b.id === selectedBank);

  const formatAadhaar = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 12);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(" ");
  };

  const isFormValid = () => {
    const aadhaarValid = aadhaarNumber.replace(/\s/g, "").length === 12;
    const bankValid = selectedBank !== null;
    const mobileValid = mobileNumber.length === 10;

    if (selectedService === "withdrawal") {
      return aadhaarValid && bankValid && mobileValid && finalAmount >= 100;
    }
    return aadhaarValid && bankValid && mobileValid;
  };

  const handleProceed = () => {
    if (isFormValid()) {
      setStep("biometric");
      setBiometricStatus("waiting");
    }
  };

  const handleBiometricCapture = () => {
    setBiometricStatus("scanning");
    setTimeout(() => {
      setBiometricStatus("success");
      setTimeout(() => {
        setStep("processing");
        setTimeout(() => {
          setStep("success");
        }, 2000);
      }, 1000);
    }, 2000);
  };

  const handleReset = () => {
    setAadhaarNumber("");
    setSelectedBank(null);
    setSelectedAmount(null);
    setCustomAmount("");
    setMobileNumber("");
    setStep("input");
    setBiometricStatus("waiting");
  };

  const getCommission = () => {
    if (selectedService === "withdrawal") {
      return finalAmount * 0.005;
    } else if (selectedService === "balance") {
      return 2;
    } else {
      return 3;
    }
  };

  const getSuccessMessage = () => {
    switch (selectedService) {
      case "withdrawal":
        return `Cash Withdrawal of ₹${finalAmount} Successful!`;
      case "balance":
        return "Balance Inquiry Successful!";
      case "statement":
        return "Mini Statement Generated!";
    }
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">AEPS</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">{getSuccessMessage()}</h2>
            <p className="text-muted-foreground mb-6">
              Transaction completed for Aadhaar ****{aadhaarNumber.replace(/\s/g, "").slice(-4)}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">AEPS{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">RRN Number</span>
                <span className="font-mono font-medium">{Math.floor(Math.random() * 900000000000) + 100000000000}</span>
              </div>
              {selectedService === "withdrawal" && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">₹{finalAmount}</span>
                </div>
              )}
              {selectedService === "balance" && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Available Balance</span>
                  <span className="font-bold text-success">₹24,530.50</span>
                </div>
              )}
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{getCommission().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Bank</span>
                <span className="font-medium">{selectedBankDetails?.shortName}</span>
              </div>
            </div>

            {selectedService === "statement" && (
              <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-md mx-auto text-left">
                <h4 className="font-semibold mb-3 text-sm">Last 5 Transactions</h4>
                <div className="space-y-2 text-xs">
                  {[
                    { date: "28 Jan", desc: "UPI/CR", amount: "+₹1,500" },
                    { date: "25 Jan", desc: "ATM/DR", amount: "-₹2,000" },
                    { date: "22 Jan", desc: "NEFT/CR", amount: "+₹5,000" },
                    { date: "20 Jan", desc: "POS/DR", amount: "-₹850" },
                    { date: "18 Jan", desc: "UPI/DR", amount: "-₹200" },
                  ].map((txn, i) => (
                    <div key={i} className="flex justify-between py-1 border-b border-border last:border-0">
                      <span className="text-muted-foreground">{txn.date}</span>
                      <span>{txn.desc}</span>
                      <span className={txn.amount.startsWith("+") ? "text-success" : "text-destructive"}>
                        {txn.amount}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset}>
                New Transaction
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Processing Transaction</h2>
            <p className="text-muted-foreground">Connecting to NPCI AEPS server...</p>
          </div>
        ) : step === "biometric" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <button
              onClick={() => setStep("input")}
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to edit
            </button>

            <div
              className={cn(
                "w-32 h-32 rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-500",
                biometricStatus === "waiting" && "bg-muted",
                biometricStatus === "scanning" && "bg-accent/20 animate-pulse",
                biometricStatus === "success" && "bg-success/20"
              )}
            >
              {biometricStatus === "success" ? (
                <CheckCircle2 className="w-16 h-16 text-success" />
              ) : (
                <Fingerprint
                  className={cn(
                    "w-16 h-16",
                    biometricStatus === "waiting" && "text-muted-foreground",
                    biometricStatus === "scanning" && "text-accent"
                  )}
                />
              )}
            </div>

            <h2 className="text-xl font-bold text-foreground mb-2">
              {biometricStatus === "waiting" && "Capture Fingerprint"}
              {biometricStatus === "scanning" && "Scanning..."}
              {biometricStatus === "success" && "Fingerprint Captured!"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {biometricStatus === "waiting" && "Place customer's finger on the biometric device"}
              {biometricStatus === "scanning" && "Please hold still while we capture the fingerprint"}
              {biometricStatus === "success" && "Biometric authentication successful"}
            </p>

            {biometricStatus === "waiting" && (
              <Button
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleBiometricCapture}
              >
                <Fingerprint className="w-4 h-4 mr-2" />
                Start Capture
              </Button>
            )}

            <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-left">
                Ensure the biometric device is connected and customer's finger is clean and dry for accurate capture.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Fingerprint className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">AEPS</h1>
                  <p className="text-sm text-muted-foreground">Aadhaar Enabled Payment System</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Service Type Selection */}
                <div className="space-y-2">
                  <Label>Service Type</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {serviceTypes.map((service) => (
                      <button
                        key={service.id}
                        onClick={() => setSelectedService(service.id as ServiceType)}
                        className={cn(
                          "p-3 rounded-xl border text-center transition-all",
                          selectedService === service.id
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <service.icon
                          className={cn(
                            "w-6 h-6 mx-auto mb-2",
                            selectedService === service.id ? "text-accent" : "text-muted-foreground"
                          )}
                        />
                        <p className="text-xs font-medium">{service.name}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Aadhaar Number Input */}
                <div className="space-y-2">
                  <Label htmlFor="aadhaar">Aadhaar Number</Label>
                  <Input
                    id="aadhaar"
                    type="text"
                    placeholder="XXXX XXXX XXXX"
                    value={formatAadhaar(aadhaarNumber)}
                    onChange={(e) => setAadhaarNumber(e.target.value.replace(/\D/g, "").slice(0, 12))}
                    className="text-lg h-12 tracking-widest"
                  />
                  {aadhaarNumber.length > 0 && aadhaarNumber.length < 12 && (
                    <p className="text-sm text-muted-foreground">
                      {12 - aadhaarNumber.length} more digits needed
                    </p>
                  )}
                </div>

                {/* Mobile Number Input */}
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number (Linked to Aadhaar)</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    placeholder="Enter 10 digit mobile number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    className="text-lg h-12"
                  />
                  {mobileNumber.length > 0 && mobileNumber.length < 10 && (
                    <p className="text-sm text-muted-foreground">
                      {10 - mobileNumber.length} more digits needed
                    </p>
                  )}
                </div>

                {/* Bank Selection */}
                <div className="space-y-2">
                  <Label>Select Bank</Label>
                  <div className="grid grid-cols-4 gap-2">
                    {banks.map((bank) => (
                      <button
                        key={bank.id}
                        onClick={() => setSelectedBank(bank.id)}
                        className={cn(
                          "p-3 rounded-xl border text-center transition-all",
                          selectedBank === bank.id
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <p className="text-xs font-medium">{bank.shortName}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Amount Selection (only for withdrawal) */}
                {selectedService === "withdrawal" && (
                  <div className="space-y-2">
                    <Label>Withdrawal Amount</Label>

                    {/* Quick Amount Chips */}
                    <div className="flex flex-wrap gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={cn("amount-chip", selectedAmount === amount && "active")}
                        >
                          ₹{amount.toLocaleString()}
                        </button>
                      ))}
                    </div>

                    {/* Custom Amount */}
                    <div className="relative mt-3">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount (min ₹100)"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 h-12"
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Maximum withdrawal: ₹10,000 per transaction
                    </p>
                  </div>
                )}

                {/* Proceed Button */}
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                  disabled={!isFormValid()}
                  onClick={handleProceed}
                >
                  <Fingerprint className="w-5 h-5 mr-2" />
                  Proceed to Biometric
                </Button>
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Transaction Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service</span>
                    <Badge variant="secondary">
                      {serviceTypes.find((s) => s.id === selectedService)?.name}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Aadhaar</span>
                    <span className="font-medium font-mono">
                      {aadhaarNumber.length > 0
                        ? `****${aadhaarNumber.slice(-4)}`
                        : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobile</span>
                    <span className="font-medium">{mobileNumber || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium">{selectedBankDetails?.shortName || "—"}</span>
                  </div>
                  {selectedService === "withdrawal" && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-medium">{finalAmount > 0 ? `₹${finalAmount.toLocaleString()}` : "—"}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.5%)</span>
                        <span className="text-success font-medium">
                          {finalAmount > 0 ? `+₹${(finalAmount * 0.005).toFixed(2)}` : "—"}
                        </span>
                      </div>
                    </>
                  )}
                  {selectedService !== "withdrawal" && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission</span>
                        <span className="text-success font-medium">
                          +₹{selectedService === "balance" ? "2.00" : "3.00"}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                  <p>
                    AEPS Balance: <span className="font-semibold text-foreground">₹12,500</span>
                  </p>
                </div>

                <div className="mt-4 p-3 bg-warning/10 rounded-xl text-xs text-warning-foreground flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-warning" />
                  <p>Ensure customer's Aadhaar is linked to their bank account for successful transaction.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

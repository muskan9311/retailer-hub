import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Car,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const banks = [
  { id: "icici", name: "ICICI Bank FASTag", color: "bg-[#F58220]", textColor: "text-white", initial: "ICICI" },
  { id: "hdfc", name: "HDFC Bank FASTag", color: "bg-[#004C8F]", textColor: "text-white", initial: "HDFC" },
  { id: "sbi", name: "SBI FASTag", color: "bg-[#22409A]", textColor: "text-white", initial: "SBI" },
  { id: "axis", name: "Axis Bank FASTag", color: "bg-[#97144D]", textColor: "text-white", initial: "Axis" },
  { id: "paytm", name: "Paytm FASTag", color: "bg-[#00BAF2]", textColor: "text-white", initial: "Paytm" },
  { id: "airtel", name: "Airtel Payments FASTag", color: "bg-[#E40000]", textColor: "text-white", initial: "A" },
];

const quickAmounts = [200, 500, 1000, 2000, 3000, 5000];

interface VehicleDetails {
  vehicleNumber: string;
  ownerName: string;
  vehicleClass: string;
  currentBalance: number;
  tagId: string;
}

type Step = "input" | "fetching" | "recharge" | "confirm" | "processing" | "success";

export default function FASTagRecharge() {
  const [selectedBank, setSelectedBank] = useState<string | null>(null);
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [vehicleDetails, setVehicleDetails] = useState<VehicleDetails | null>(null);

  const selectedBankDetails = banks.find((b) => b.id === selectedBank);
  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const formatVehicleNumber = (value: string) => {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  };

  const isFormValid = () => {
    return selectedBank && vehicleNumber.length >= 9;
  };

  const handleFetchDetails = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setVehicleDetails({
          vehicleNumber: vehicleNumber,
          ownerName: "Sanjay Gupta",
          vehicleClass: "Car/Jeep/Van",
          currentBalance: 145,
          tagId: `TAG${Date.now().toString().slice(-8)}`,
        });
        setStep("recharge");
      }, 1500);
    }
  };

  const handleProceed = () => {
    if (finalAmount >= 100) {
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
    setSelectedBank(null);
    setVehicleNumber("");
    setSelectedAmount(null);
    setCustomAmount("");
    setStep("input");
    setVehicleDetails(null);
  };

  const commission = finalAmount * 0.01;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">FASTag Recharge</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Recharge Successful!</h2>
            <p className="text-muted-foreground mb-6">
              ₹{finalAmount} added to FASTag for {vehicleNumber}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">FT{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Vehicle Number</span>
                <span className="font-mono font-medium">{vehicleNumber}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">New Balance</span>
                <span className="font-bold text-success">₹{(vehicleDetails?.currentBalance || 0) + finalAmount}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,730</span>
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
            <p className="text-muted-foreground">Adding balance to FASTag...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Vehicle Details</h2>
            <p className="text-muted-foreground">Verifying FASTag with {selectedBankDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Car className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">FASTag Recharge</h1>
                  <p className="text-sm text-muted-foreground">Recharge toll FASTag instantly</p>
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
                      <span className="text-muted-foreground">Vehicle Number</span>
                      <span className="font-mono font-medium">{vehicleNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner Name</span>
                      <span className="font-medium">{vehicleDetails?.ownerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium">{selectedBankDetails?.name}</span>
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
                      setVehicleDetails(null);
                    }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change vehicle
                  </button>

                  {/* Vehicle Details Card */}
                  <div className="bg-muted/50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                          <Car className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <p className="font-mono font-semibold">{vehicleDetails?.vehicleNumber}</p>
                          <p className="text-sm text-muted-foreground">{vehicleDetails?.ownerName}</p>
                        </div>
                      </div>
                      <Badge variant="secondary">{vehicleDetails?.vehicleClass}</Badge>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Current Balance</span>
                      <span className={cn(
                        "font-bold",
                        (vehicleDetails?.currentBalance || 0) < 200 ? "text-warning" : "text-success"
                      )}>
                        ₹{vehicleDetails?.currentBalance}
                      </span>
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-2">
                    <Label>Recharge Amount</Label>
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
                          ₹{amount}
                        </button>
                      ))}
                    </div>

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
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={finalAmount < 100}
                    onClick={handleProceed}
                  >
                    Proceed to Pay
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Bank Selection */}
                  <div className="space-y-2">
                    <Label>Select FASTag Bank</Label>
                    <div className="grid grid-cols-3 gap-2">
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
                          <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-[9px]",
                            bank.color,
                            bank.textColor
                          )}>
                            {bank.initial}
                          </div>
                          <p className="text-xs font-medium mt-2 truncate">{bank.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Vehicle Number Input */}
                  <div className="space-y-2">
                    <Label htmlFor="vehicle">Vehicle Number</Label>
                    <Input
                      id="vehicle"
                      type="text"
                      placeholder="e.g., MH12AB1234"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(formatVehicleNumber(e.target.value))}
                      className="text-lg h-12 font-mono uppercase"
                    />
                    {vehicleNumber.length > 0 && vehicleNumber.length < 9 && (
                      <p className="text-sm text-muted-foreground">
                        Enter valid vehicle number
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
                    Fetch FASTag Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Enter the vehicle registration number exactly as shown on your FASTag.
                      The FASTag must be linked to the selected bank.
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
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium">{selectedBankDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span className="font-mono font-medium">{vehicleNumber || "—"}</span>
                  </div>
                  {vehicleDetails && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner</span>
                      <span className="font-medium">{vehicleDetails.ownerName}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-medium">{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission (1%)</span>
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

                {vehicleDetails && vehicleDetails.currentBalance < 200 && (
                  <div className="mt-4 p-3 bg-warning/10 rounded-xl text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-warning" />
                    <p className="text-warning-foreground">
                      Low FASTag balance. Recommend recharge of at least ₹500 for smooth toll passage.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

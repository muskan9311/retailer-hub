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
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">FASTag Recharge</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Recharge Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{finalAmount} added to FASTag for {vehicleNumber}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">FT{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Vehicle Number</span>
                <span className="font-mono font-medium">{vehicleNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">New Balance</span>
                <span className="font-bold text-success">₹{(vehicleDetails?.currentBalance || 0) + finalAmount}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,730</span>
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
            <p className="text-sm sm:text-base text-muted-foreground">Adding balance to FASTag...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Vehicle Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Verifying FASTag with {selectedBankDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Car className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">FASTag Recharge</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Recharge toll FASTag instantly</p>
                </div>
              </div>

              {step === "confirm" ? (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("recharge")}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Vehicle Number</span>
                      <span className="font-mono font-medium">{vehicleNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner Name</span>
                      <span className="font-medium truncate ml-2 max-w-[50%]">{vehicleDetails?.ownerName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium truncate ml-2 max-w-[50%]">{selectedBankDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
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
              ) : step === "recharge" ? (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("input");
                      setVehicleDetails(null);
                    }}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Change vehicle
                  </button>

                  {/* Vehicle Details Card */}
                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4">
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 bg-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                          <Car className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                        </div>
                        <div className="min-w-0">
                          <p className="font-mono font-semibold text-sm sm:text-base">{vehicleDetails?.vehicleNumber}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">{vehicleDetails?.ownerName}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="ml-2 text-[10px] sm:text-xs flex-shrink-0">{vehicleDetails?.vehicleClass}</Badge>
                    </div>
                    <div className="flex justify-between text-xs sm:text-sm">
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
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Recharge Amount</Label>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={cn("amount-chip text-xs sm:text-sm", selectedAmount === amount && "active")}
                        >
                          ₹{amount}
                        </button>
                      ))}
                    </div>

                    <div className="relative mt-2 sm:mt-3">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount (min ₹100)"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 h-10 sm:h-12 text-sm"
                      />
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={finalAmount < 100}
                    onClick={handleProceed}
                  >
                    Proceed to Pay
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* Bank Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select FASTag Bank</Label>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      {banks.map((bank) => (
                        <button
                          key={bank.id}
                          onClick={() => setSelectedBank(bank.id)}
                          className={cn(
                            "p-2 sm:p-3 rounded-xl border text-center transition-all",
                            selectedBank === bank.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className={cn(
                            "w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-[7px] sm:text-[9px]",
                            bank.color,
                            bank.textColor
                          )}>
                            {bank.initial}
                          </div>
                          <p className="text-[10px] sm:text-xs font-medium mt-1 sm:mt-2 truncate">{bank.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Vehicle Number Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="vehicle" className="text-xs sm:text-sm">Vehicle Number</Label>
                    <Input
                      id="vehicle"
                      type="text"
                      placeholder="e.g., MH12AB1234"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(formatVehicleNumber(e.target.value))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono uppercase"
                    />
                    {vehicleNumber.length > 0 && vehicleNumber.length < 9 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Enter valid vehicle number
                      </p>
                    )}
                  </div>

                  {/* Fetch Details Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchDetails}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Fetch FASTag Details
                  </Button>

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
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
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Recharge Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium truncate ml-2 max-w-[50%]">{selectedBankDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span className="font-mono font-medium">{vehicleNumber || "—"}</span>
                  </div>
                  {vehicleDetails && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Owner</span>
                      <span className="font-medium truncate ml-2 max-w-[50%]">{vehicleDetails.ownerName}</span>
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
                  <div className="flex justify-between text-base sm:text-lg font-bold">
                    <span>Total Debit</span>
                    <span>{finalAmount > 0 ? `₹${finalAmount}` : "—"}</span>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                {vehicleDetails && vehicleDetails.currentBalance < 200 && (
                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-warning/10 rounded-xl text-[10px] sm:text-xs flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-warning" />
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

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
  Calendar,
  Shield,
  Bike,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const vehicleTypes = [
  { id: "car", name: "Car", icon: Car },
  { id: "bike", name: "Two Wheeler", icon: Bike },
];

const insurers = [
  { id: "icici-lombard", name: "ICICI Lombard", color: "bg-[#F58220]", textColor: "text-white", initial: "IL" },
  { id: "hdfc-ergo", name: "HDFC Ergo", color: "bg-[#E31837]", textColor: "text-white", initial: "HE" },
  { id: "bajaj-allianz", name: "Bajaj Allianz", color: "bg-[#0066B3]", textColor: "text-white", initial: "BA" },
  { id: "new-india", name: "New India Assurance", color: "bg-[#006B3F]", textColor: "text-white", initial: "NI" },
  { id: "tata-aig", name: "Tata AIG", color: "bg-[#486AAE]", textColor: "text-white", initial: "TA" },
  { id: "reliance", name: "Reliance General", color: "bg-[#D31145]", textColor: "text-white", initial: "RG" },
];

interface PolicyDetails {
  policyNumber: string;
  vehicleOwner: string;
  vehicleNumber: string;
  vehicleModel: string;
  policyType: string;
  premiumAmount: number;
  expiryDate: string;
  idvValue: string;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";
type VehicleType = "car" | "bike";

export default function VehicleInsurance() {
  const [selectedVehicle, setSelectedVehicle] = useState<VehicleType>("car");
  const [selectedInsurer, setSelectedInsurer] = useState<string>("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [policyDetails, setPolicyDetails] = useState<PolicyDetails | null>(null);

  const selectedInsurerDetails = insurers.find((i) => i.id === selectedInsurer);

  const formatVehicleNumber = (value: string) => {
    return value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 10);
  };

  const isFormValid = () => {
    return selectedInsurer && policyNumber.length >= 8 && vehicleNumber.length >= 9;
  };

  const handleFetch = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setPolicyDetails({
          policyNumber: policyNumber,
          vehicleOwner: "Deepak Sharma",
          vehicleNumber: vehicleNumber,
          vehicleModel: selectedVehicle === "car" ? "Maruti Swift VXI" : "Honda Activa 6G",
          policyType: "Comprehensive",
          premiumAmount: selectedVehicle === "car" ? 8500 : 2800,
          expiryDate: "28 Feb 2025",
          idvValue: selectedVehicle === "car" ? "₹4,50,000" : "₹65,000",
        });
        setStep("confirm");
      }, 1500);
    }
  };

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2000);
  };

  const handleReset = () => {
    setSelectedInsurer("");
    setPolicyNumber("");
    setVehicleNumber("");
    setStep("input");
    setPolicyDetails(null);
  };

  const commission = policyDetails ? policyDetails.premiumAmount * 0.025 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Vehicle Insurance</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Renewal Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              Policy renewed for {policyDetails?.vehicleNumber}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">VI{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Policy Number</span>
                <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{policyDetails?.policyNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Vehicle</span>
                <span className="font-medium">{policyDetails?.vehicleNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">New Expiry Date</span>
                <span className="font-medium text-success">28 Feb 2026</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹36,730</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Renewal
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Policy
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Renewal</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to {selectedInsurerDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Policy Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Getting policy information...</p>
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
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Vehicle Insurance</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Renew bike & car insurance</p>
                </div>
              </div>

              {step === "confirm" && policyDetails ? (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("input")}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-border">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm text-muted-foreground">Vehicle Owner</p>
                        <p className="font-semibold text-base sm:text-lg truncate">{policyDetails.vehicleOwner}</p>
                      </div>
                      <Badge variant="secondary" className="ml-2 text-[10px] sm:text-xs">{policyDetails.policyType}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Policy Number</p>
                        <p className="font-mono font-medium truncate">{policyDetails.policyNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Vehicle Number</p>
                        <p className="font-mono font-medium">{policyDetails.vehicleNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Vehicle Model</p>
                        <p className="font-medium truncate">{policyDetails.vehicleModel}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">IDV Value</p>
                        <p className="font-medium">{policyDetails.idvValue}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-border">
                      <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-warning">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Expiry: {policyDetails.expiryDate}
                      </div>
                      <div className="text-right">
                        <p className="text-xs sm:text-sm text-muted-foreground">Premium Amount</p>
                        <p className="text-xl sm:text-2xl font-bold text-foreground">₹{policyDetails.premiumAmount.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Renew Policy ₹{policyDetails.premiumAmount.toLocaleString()}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* Vehicle Type Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Vehicle Type</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {vehicleTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => setSelectedVehicle(type.id as VehicleType)}
                          className={cn(
                            "p-3 sm:p-4 rounded-xl border text-left transition-all flex items-center gap-2 sm:gap-3",
                            selectedVehicle === type.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <type.icon className={cn("w-5 h-5 sm:w-6 sm:h-6", selectedVehicle === type.id ? "text-accent" : "text-muted-foreground")} />
                          <span className="font-medium text-sm sm:text-base">{type.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Insurer Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Insurance Company</Label>
                    <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                      {insurers.map((insurer) => (
                        <button
                          key={insurer.id}
                          onClick={() => setSelectedInsurer(insurer.id)}
                          className={cn(
                            "p-2 sm:p-3 rounded-xl border text-center transition-all",
                            selectedInsurer === insurer.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-[10px] sm:text-xs", insurer.color, insurer.textColor)}>
                            {insurer.initial}
                          </div>
                          <p className="text-[10px] sm:text-xs font-medium mt-1 truncate">{insurer.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Policy Number Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="policy" className="text-xs sm:text-sm">Policy Number</Label>
                    <Input
                      id="policy"
                      type="text"
                      placeholder="Enter policy number"
                      value={policyNumber}
                      onChange={(e) => setPolicyNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 20))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono"
                    />
                  </div>

                  {/* Vehicle Number */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="vehicle" className="text-xs sm:text-sm">Vehicle Registration Number</Label>
                    <Input
                      id="vehicle"
                      type="text"
                      placeholder="e.g., MH12AB1234"
                      value={vehicleNumber}
                      onChange={(e) => setVehicleNumber(formatVehicleNumber(e.target.value))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono uppercase"
                    />
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetch}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Fetch Policy Details
                  </Button>

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Policy number can be found on your existing insurance document.
                      Ensure vehicle number matches exactly as registered.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Renewal Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle Type</span>
                    <Badge variant="secondary" className="capitalize text-[10px] sm:text-xs">{selectedVehicle}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Insurer</span>
                    <span className="font-medium truncate ml-2 max-w-[50%]">{selectedInsurerDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vehicle</span>
                    <span className="font-mono font-medium">{vehicleNumber || "—"}</span>
                  </div>

                  {policyDetails && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Owner</span>
                        <span className="font-medium truncate ml-2 max-w-[50%]">{policyDetails.vehicleOwner}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Premium</span>
                        <span className="font-medium">₹{policyDetails.premiumAmount.toLocaleString()}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (2.5%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-base sm:text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{policyDetails.premiumAmount.toLocaleString()}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-accent/10 rounded-xl text-[10px] sm:text-xs flex items-start gap-2">
                  <Shield className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <p>Renew before expiry to maintain continuous coverage and NCB benefits.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

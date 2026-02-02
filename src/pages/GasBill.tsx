import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Flame,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const serviceTypes = [
  { id: "piped", name: "Piped Gas", description: "PNG bill payment" },
  { id: "lpg", name: "LPG Cylinder", description: "Book LPG refill" },
];

const pngProviders = [
  { id: "mngl", name: "Mahanagar Gas (MNGL)" },
  { id: "igl", name: "Indraprastha Gas (IGL)" },
  { id: "adani-gas", name: "Adani Gas" },
  { id: "ggl", name: "Gujarat Gas" },
  { id: "gail", name: "GAIL Gas" },
];

const lpgProviders = [
  { id: "hp", name: "HP Gas", color: "bg-[#00843D]", textColor: "text-white", initial: "HP" },
  { id: "indane", name: "Indane Gas", color: "bg-[#FF6B00]", textColor: "text-white", initial: "IN" },
  { id: "bharat", name: "Bharat Gas", color: "bg-[#E31E24]", textColor: "text-white", initial: "BG" },
];

interface BillDetails {
  customerName: string;
  billNumber: string;
  billDate: string;
  dueDate: string;
  billAmount: number;
  consumption: string;
  address: string;
}

interface LPGDetails {
  customerName: string;
  consumerId: string;
  distributorName: string;
  lastRefillDate: string;
  cylinderPrice: number;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";
type ServiceType = "piped" | "lpg";

export default function GasBill() {
  const [selectedService, setSelectedService] = useState<ServiceType>("piped");
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [consumerId, setConsumerId] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);
  const [lpgDetails, setLpgDetails] = useState<LPGDetails | null>(null);

  const isFormValid = () => {
    return selectedProvider && consumerId.length >= 8;
  };

  const handleFetch = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        if (selectedService === "piped") {
          setBillDetails({
            customerName: "Neha Kapoor",
            billNumber: `PNG${Date.now().toString().slice(-8)}`,
            billDate: "01 Jan 2025",
            dueDate: "15 Jan 2025",
            billAmount: 1250,
            consumption: "18 SCM",
            address: "B-204, Sunrise Apartments, Andheri",
          });
        } else {
          setLpgDetails({
            customerName: "Neha Kapoor",
            consumerId: consumerId,
            distributorName: "Krishna Gas Agency",
            lastRefillDate: "15 Dec 2024",
            cylinderPrice: 903,
          });
        }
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
    setSelectedProvider("");
    setConsumerId("");
    setStep("input");
    setBillDetails(null);
    setLpgDetails(null);
  };

  const finalAmount = selectedService === "piped" ? billDetails?.billAmount || 0 : lpgDetails?.cylinderPrice || 0;
  const commission = finalAmount * 0.002;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Gas Bill</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {selectedService === "piped" ? "Bill Payment Successful!" : "LPG Booking Successful!"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{finalAmount} {selectedService === "piped" ? "paid" : "booked"} for {billDetails?.customerName || lpgDetails?.customerName}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              {selectedService === "lpg" && (
                <div className="flex justify-between text-xs sm:text-sm mb-2">
                  <span className="text-muted-foreground">Booking ID</span>
                  <span className="font-mono font-medium">LPG{Date.now().toString().slice(-6)}</span>
                </div>
              )}
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Consumer ID</span>
                <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{consumerId}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,327</span>
              </div>
            </div>

            {selectedService === "lpg" && (
              <div className="bg-accent/10 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto text-left">
                <p className="text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">Expected Delivery</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">
                  Your cylinder will be delivered within 3-5 working days.
                  You will receive an SMS with delivery details.
                </p>
              </div>
            )}

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                {selectedService === "piped" ? "New Payment" : "New Booking"}
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">
              {selectedService === "piped" ? "Processing Payment" : "Processing Booking"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground">Please wait...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Getting information from provider...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Gas Bill</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Piped gas bill & LPG booking</p>
                </div>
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

                  {selectedService === "piped" && billDetails ? (
                    <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                      <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-border">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm text-muted-foreground">Customer Name</p>
                          <p className="font-semibold text-base sm:text-lg truncate">{billDetails.customerName}</p>
                        </div>
                        <Badge variant="secondary" className="ml-2 text-[10px] sm:text-xs">PNG</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                        <div>
                          <p className="text-muted-foreground">Bill Number</p>
                          <p className="font-medium truncate">{billDetails.billNumber}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Consumption</p>
                          <p className="font-medium">{billDetails.consumption}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-border">
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-warning">
                          <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          Due: {billDetails.dueDate}
                        </div>
                        <div className="text-right">
                          <p className="text-xs sm:text-sm text-muted-foreground">Bill Amount</p>
                          <p className="text-xl sm:text-2xl font-bold text-foreground">₹{billDetails.billAmount}</p>
                        </div>
                      </div>
                    </div>
                  ) : lpgDetails ? (
                    <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                      <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-border">
                        <div className="min-w-0 flex-1">
                          <p className="text-xs sm:text-sm text-muted-foreground">Customer Name</p>
                          <p className="font-semibold text-base sm:text-lg truncate">{lpgDetails.customerName}</p>
                        </div>
                        <Badge variant="secondary" className="ml-2 text-[10px] sm:text-xs">LPG</Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                        <div>
                          <p className="text-muted-foreground">Consumer ID</p>
                          <p className="font-mono font-medium truncate">{lpgDetails.consumerId}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Distributor</p>
                          <p className="font-medium truncate">{lpgDetails.distributorName}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Last Refill</p>
                          <p className="font-medium">{lpgDetails.lastRefillDate}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Cylinder Price</p>
                          <p className="text-lg sm:text-xl font-bold text-foreground">₹{lpgDetails.cylinderPrice}</p>
                        </div>
                      </div>
                    </div>
                  ) : null}

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    {selectedService === "piped" ? `Pay ₹${finalAmount}` : `Book Cylinder ₹${finalAmount}`}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* Service Type Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Service Type</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {serviceTypes.map((type) => (
                        <button
                          key={type.id}
                          onClick={() => {
                            setSelectedService(type.id as ServiceType);
                            setSelectedProvider("");
                          }}
                          className={cn(
                            "p-3 sm:p-4 rounded-xl border text-left transition-all",
                            selectedService === type.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <p className="font-medium text-sm sm:text-base">{type.name}</p>
                          <p className="text-[10px] sm:text-xs text-muted-foreground">{type.description}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Provider Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Provider</Label>
                    {selectedService === "piped" ? (
                      <Select value={selectedProvider} onValueChange={setSelectedProvider}>
                        <SelectTrigger className="h-10 sm:h-12 text-sm">
                          <SelectValue placeholder="Select gas provider" />
                        </SelectTrigger>
                        <SelectContent>
                          {pngProviders.map((provider) => (
                            <SelectItem key={provider.id} value={provider.id}>
                              {provider.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    ) : (
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                        {lpgProviders.map((provider) => (
                          <button
                            key={provider.id}
                            onClick={() => setSelectedProvider(provider.id)}
                            className={cn(
                              "p-2 sm:p-3 rounded-xl border text-center transition-all",
                              selectedProvider === provider.id
                                ? "border-accent bg-accent/5"
                                : "border-border hover:border-accent/50"
                            )}
                          >
                            <div className={cn("w-8 h-8 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-xs sm:text-sm", provider.color, provider.textColor)}>
                              {provider.initial}
                            </div>
                            <p className="text-[10px] sm:text-xs font-medium mt-1">{provider.name}</p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Consumer ID Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="consumer" className="text-xs sm:text-sm">
                      {selectedService === "piped" ? "Consumer Number" : "LPG Consumer ID"}
                    </Label>
                    <Input
                      id="consumer"
                      type="text"
                      placeholder={selectedService === "piped" ? "Enter BP/CA number" : "Enter 17-digit consumer ID"}
                      value={consumerId}
                      onChange={(e) => setConsumerId(e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 17))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono"
                    />
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetch}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    {selectedService === "piped" ? "Fetch Bill" : "Fetch Details"}
                  </Button>

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      {selectedService === "piped"
                        ? "Consumer number can be found on your gas bill."
                        : "LPG Consumer ID is a 17-digit number on your passbook or gas connection slip."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service</span>
                    <Badge variant="secondary" className="text-[10px] sm:text-xs">
                      {selectedService === "piped" ? "Piped Gas" : "LPG"}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Provider</span>
                    <span className="font-medium text-right truncate ml-2 max-w-[50%]">
                      {selectedService === "piped"
                        ? pngProviders.find((p) => p.id === selectedProvider)?.name || "—"
                        : lpgProviders.find((p) => p.id === selectedProvider)?.name || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consumer ID</span>
                    <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{consumerId || "—"}</span>
                  </div>

                  {(billDetails || lpgDetails) && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-medium">₹{finalAmount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.2%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-base sm:text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{finalAmount}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

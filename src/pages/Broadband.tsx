import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  Wifi,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
  Phone,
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
  { id: "broadband", name: "Broadband", description: "Fiber/DSL internet" },
  { id: "landline", name: "Landline", description: "Fixed line phone" },
];

const providers = [
  { id: "jio-fiber", name: "Jio Fiber", color: "bg-[#0A2885]", textColor: "text-white", initial: "Jio" },
  { id: "airtel-xstream", name: "Airtel Xstream", color: "bg-[#E40000]", textColor: "text-white", initial: "A" },
  { id: "bsnl", name: "BSNL Broadband", color: "bg-[#00843D]", textColor: "text-white", initial: "B" },
  { id: "act", name: "ACT Fibernet", color: "bg-[#E31E25]", textColor: "text-white", initial: "ACT" },
  { id: "tata-play", name: "Tata Play Fiber", color: "bg-[#6B3FA0]", textColor: "text-white", initial: "TP" },
  { id: "hathway", name: "Hathway", color: "bg-[#231F20]", textColor: "text-white", initial: "H" },
];

interface BillDetails {
  customerName: string;
  billNumber: string;
  billDate: string;
  dueDate: string;
  billAmount: number;
  planName: string;
  dataLimit: string;
  speed: string;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";
type ServiceType = "broadband" | "landline";

export default function Broadband() {
  const [selectedService, setSelectedService] = useState<ServiceType>("broadband");
  const [selectedProvider, setSelectedProvider] = useState<string>("");
  const [accountNumber, setAccountNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);

  const selectedProviderDetails = providers.find((p) => p.id === selectedProvider);

  const isFormValid = () => {
    return selectedProvider && accountNumber.length >= 8;
  };

  const handleFetchBill = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setBillDetails({
          customerName: "Vikram Singh",
          billNumber: `BB${Date.now().toString().slice(-8)}`,
          billDate: "01 Jan 2025",
          dueDate: "15 Jan 2025",
          billAmount: selectedService === "broadband" ? 999 : 450,
          planName: selectedService === "broadband" ? "Fiber 100 Mbps" : "Landline Unlimited",
          dataLimit: selectedService === "broadband" ? "Unlimited" : "N/A",
          speed: selectedService === "broadband" ? "100 Mbps" : "N/A",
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
    setSelectedProvider("");
    setAccountNumber("");
    setStep("input");
    setBillDetails(null);
  };

  const commission = billDetails ? billDetails.billAmount * 0.01 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground truncate">Broadband & Landline</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Bill Payment Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{billDetails?.billAmount} paid for {billDetails?.customerName}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Provider</span>
                <span className="font-medium truncate ml-2 max-w-[50%]">{selectedProviderDetails?.name}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Account No.</span>
                <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{accountNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,231</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Payment
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Payment</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to {selectedProviderDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Bill Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Getting bill from {selectedProviderDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Wifi className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Broadband & Landline</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Pay internet and phone bills</p>
                </div>
              </div>

              {step === "confirm" && billDetails ? (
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
                        <p className="text-xs sm:text-sm text-muted-foreground">Customer Name</p>
                        <p className="font-semibold text-base sm:text-lg truncate">{billDetails.customerName}</p>
                      </div>
                      <div className="text-right ml-2">
                        <p className="text-xs sm:text-sm text-muted-foreground">Account No.</p>
                        <p className="font-mono font-medium text-xs sm:text-sm">{accountNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Plan</p>
                        <p className="font-medium truncate">{billDetails.planName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Bill Date</p>
                        <p className="font-medium">{billDetails.billDate}</p>
                      </div>
                      {selectedService === "broadband" && (
                        <>
                          <div>
                            <p className="text-muted-foreground">Speed</p>
                            <p className="font-medium">{billDetails.speed}</p>
                          </div>
                          <div>
                            <p className="text-muted-foreground">Data Limit</p>
                            <p className="font-medium">{billDetails.dataLimit}</p>
                          </div>
                        </>
                      )}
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

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Pay ₹{billDetails.billAmount}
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
                          onClick={() => setSelectedService(type.id as ServiceType)}
                          className={cn(
                            "p-3 sm:p-4 rounded-xl border text-left transition-all flex items-center gap-2 sm:gap-3",
                            selectedService === type.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          {type.id === "broadband" ? (
                            <Wifi className={cn("w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0", selectedService === type.id ? "text-accent" : "text-muted-foreground")} />
                          ) : (
                            <Phone className={cn("w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0", selectedService === type.id ? "text-accent" : "text-muted-foreground")} />
                          )}
                          <div className="min-w-0">
                            <p className="font-medium text-sm sm:text-base">{type.name}</p>
                            <p className="text-[10px] sm:text-xs text-muted-foreground truncate">{type.description}</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Provider Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Provider</Label>
                    <Select value={selectedProvider} onValueChange={setSelectedProvider}>
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder="Select your provider" />
                      </SelectTrigger>
                      <SelectContent>
                        {providers.map((provider) => (
                          <SelectItem key={provider.id} value={provider.id}>
                            <span className="flex items-center gap-2">
                              <span className={cn(
                                "w-5 h-5 sm:w-6 sm:h-6 rounded flex items-center justify-center text-[8px] sm:text-[10px] font-bold",
                                provider.color,
                                provider.textColor
                              )}>
                                {provider.initial}
                              </span>
                              <span className="text-sm">{provider.name}</span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Account Number Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="account" className="text-xs sm:text-sm">
                      {selectedService === "broadband" ? "Account Number / User ID" : "Landline Number"}
                    </Label>
                    <Input
                      id="account"
                      type="text"
                      placeholder={selectedService === "broadband" ? "Enter account number" : "Enter landline number with STD code"}
                      value={accountNumber}
                      onChange={(e) => setAccountNumber(e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono"
                    />
                    {accountNumber.length > 0 && accountNumber.length < 8 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Enter at least 8 characters
                      </p>
                    )}
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchBill}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Fetch Bill Details
                  </Button>

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      {selectedService === "broadband"
                        ? "Account number can be found on your broadband bill or welcome letter."
                        : "Enter landline number including STD code (e.g., 01124567890)."}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Bill Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service</span>
                    <span className="font-medium capitalize">{selectedService}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Provider</span>
                    <span className="font-medium truncate ml-2 max-w-[50%]">{selectedProviderDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Account No.</span>
                    <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{accountNumber || "—"}</span>
                  </div>

                  {billDetails && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Customer</span>
                        <span className="font-medium truncate ml-2 max-w-[50%]">{billDetails.customerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bill Amount</span>
                        <span className="font-medium">₹{billDetails.billAmount}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (1%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-base sm:text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{billDetails.billAmount}</span>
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

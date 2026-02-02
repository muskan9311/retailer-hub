import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Heart,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
  Shield,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const insurers = [
  { id: "lic", name: "LIC of India", color: "bg-[#00274C]", textColor: "text-white", initial: "LIC" },
  { id: "hdfc-life", name: "HDFC Life", color: "bg-[#004C8F]", textColor: "text-white", initial: "H" },
  { id: "icici-pru", name: "ICICI Prudential", color: "bg-[#F58220]", textColor: "text-white", initial: "IP" },
  { id: "sbi-life", name: "SBI Life", color: "bg-[#22409A]", textColor: "text-white", initial: "SBI" },
  { id: "max-life", name: "Max Life", color: "bg-[#E31837]", textColor: "text-white", initial: "M" },
  { id: "bajaj-life", name: "Bajaj Allianz Life", color: "bg-[#0066B3]", textColor: "text-white", initial: "BA" },
];

interface PolicyDetails {
  policyNumber: string;
  policyHolder: string;
  planName: string;
  premiumAmount: number;
  dueDate: string;
  sumAssured: string;
  policyTerm: string;
  premiumFrequency: string;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";

export default function LifeInsurance() {
  const [selectedInsurer, setSelectedInsurer] = useState<string>("");
  const [policyNumber, setPolicyNumber] = useState("");
  const [dob, setDob] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [policyDetails, setPolicyDetails] = useState<PolicyDetails | null>(null);

  const selectedInsurerDetails = insurers.find((i) => i.id === selectedInsurer);

  const isFormValid = () => {
    return selectedInsurer && policyNumber.length >= 8 && dob;
  };

  const handleFetch = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setPolicyDetails({
          policyNumber: policyNumber,
          policyHolder: "Ramesh Kumar Singh",
          planName: "Jeevan Anand",
          premiumAmount: 24500,
          dueDate: "15 Feb 2025",
          sumAssured: "₹10,00,000",
          policyTerm: "20 Years",
          premiumFrequency: "Annual",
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
    setDob("");
    setStep("input");
    setPolicyDetails(null);
  };

  const commission = policyDetails ? policyDetails.premiumAmount * 0.005 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Life Insurance</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Premium Payment Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{policyDetails?.premiumAmount.toLocaleString()} paid for {policyDetails?.policyHolder}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">LI{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Policy Number</span>
                <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{policyDetails?.policyNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Insurer</span>
                <span className="font-medium truncate ml-2 max-w-[50%]">{selectedInsurerDetails?.name}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹20,730</span>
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
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Life Insurance</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Pay life insurance premium</p>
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
                        <p className="text-xs sm:text-sm text-muted-foreground">Policy Holder</p>
                        <p className="font-semibold text-base sm:text-lg truncate">{policyDetails.policyHolder}</p>
                      </div>
                      <Badge variant="secondary" className="ml-2 text-[10px] sm:text-xs">{policyDetails.premiumFrequency}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Policy Number</p>
                        <p className="font-mono font-medium truncate">{policyDetails.policyNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Plan Name</p>
                        <p className="font-medium truncate">{policyDetails.planName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Sum Assured</p>
                        <p className="font-medium">{policyDetails.sumAssured}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Policy Term</p>
                        <p className="font-medium">{policyDetails.policyTerm}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2.5 sm:pt-3 border-t border-border">
                      <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-warning">
                        <Calendar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        Due: {policyDetails.dueDate}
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
                    Pay ₹{policyDetails.premiumAmount.toLocaleString()}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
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
                      onChange={(e) => setPolicyNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15))}
                      className="text-sm sm:text-lg h-10 sm:h-12 font-mono"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="dob" className="text-xs sm:text-sm">Date of Birth (Policy Holder)</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="h-10 sm:h-12 text-sm"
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
                      Policy number can be found on your policy document or premium receipt.
                      Date of birth should match the policy holder's records.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Premium Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Insurer</span>
                    <span className="font-medium truncate ml-2 max-w-[50%]">{selectedInsurerDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Policy No.</span>
                    <span className="font-mono font-medium truncate ml-2 max-w-[50%]">{policyNumber || "—"}</span>
                  </div>

                  {policyDetails && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Policy Holder</span>
                        <span className="font-medium truncate ml-2 max-w-[50%]">{policyDetails.policyHolder}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Premium</span>
                        <span className="font-medium">₹{policyDetails.premiumAmount.toLocaleString()}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.5%)</span>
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
                  <p>Pay premium before due date to keep your policy active and claim benefits.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

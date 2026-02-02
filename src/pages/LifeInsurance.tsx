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
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Life Insurance</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Premium Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">
              ₹{policyDetails?.premiumAmount.toLocaleString()} paid for {policyDetails?.policyHolder}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">LI{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Policy Number</span>
                <span className="font-mono font-medium">{policyDetails?.policyNumber}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Insurer</span>
                <span className="font-medium">{selectedInsurerDetails?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹20,730</span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset}>
                New Payment
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Processing Payment</h2>
            <p className="text-muted-foreground">Connecting to {selectedInsurerDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Policy Details</h2>
            <p className="text-muted-foreground">Getting policy information...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Heart className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Life Insurance</h1>
                  <p className="text-sm text-muted-foreground">Pay life insurance premium</p>
                </div>
              </div>

              {step === "confirm" && policyDetails ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("input")}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <div>
                        <p className="text-sm text-muted-foreground">Policy Holder</p>
                        <p className="font-semibold text-lg">{policyDetails.policyHolder}</p>
                      </div>
                      <Badge variant="secondary">{policyDetails.premiumFrequency}</Badge>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Policy Number</p>
                        <p className="font-mono font-medium">{policyDetails.policyNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Plan Name</p>
                        <p className="font-medium">{policyDetails.planName}</p>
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

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-warning">
                        <Calendar className="w-4 h-4" />
                        Due: {policyDetails.dueDate}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Premium Amount</p>
                        <p className="text-2xl font-bold text-foreground">₹{policyDetails.premiumAmount.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    onClick={handleConfirm}
                  >
                    Pay ₹{policyDetails.premiumAmount.toLocaleString()}
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Insurer Selection */}
                  <div className="space-y-2">
                    <Label>Select Insurance Company</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {insurers.map((insurer) => (
                        <button
                          key={insurer.id}
                          onClick={() => setSelectedInsurer(insurer.id)}
                          className={cn(
                            "p-3 rounded-xl border text-center transition-all",
                            selectedInsurer === insurer.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mx-auto font-bold text-xs", insurer.color, insurer.textColor)}>
                            {insurer.initial}
                          </div>
                          <p className="text-xs font-medium mt-1 truncate">{insurer.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Policy Number Input */}
                  <div className="space-y-2">
                    <Label htmlFor="policy">Policy Number</Label>
                    <Input
                      id="policy"
                      type="text"
                      placeholder="Enter policy number"
                      value={policyNumber}
                      onChange={(e) => setPolicyNumber(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 15))}
                      className="text-lg h-12 font-mono"
                    />
                  </div>

                  {/* Date of Birth */}
                  <div className="space-y-2">
                    <Label htmlFor="dob">Date of Birth (Policy Holder)</Label>
                    <Input
                      id="dob"
                      type="date"
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className="h-12"
                    />
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetch}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Fetch Policy Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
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
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Premium Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Insurer</span>
                    <span className="font-medium">{selectedInsurerDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Policy No.</span>
                    <span className="font-mono font-medium">{policyNumber || "—"}</span>
                  </div>

                  {policyDetails && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Policy Holder</span>
                        <span className="font-medium">{policyDetails.policyHolder}</span>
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
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{policyDetails.premiumAmount.toLocaleString()}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                <div className="mt-4 p-3 bg-accent/10 rounded-xl text-xs flex items-start gap-2">
                  <Shield className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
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

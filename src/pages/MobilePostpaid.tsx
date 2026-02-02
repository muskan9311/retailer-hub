import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  Smartphone,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const operators = [
  { id: "jio", name: "Jio Postpaid", color: "bg-[#0A2885]", textColor: "text-white", initial: "Jio" },
  { id: "airtel", name: "Airtel Postpaid", color: "bg-[#E40000]", textColor: "text-white", initial: "A" },
  { id: "vi", name: "Vi Postpaid", color: "bg-gradient-to-r from-[#FFD700] to-[#E60012]", textColor: "text-white", initial: "Vi" },
  { id: "bsnl", name: "BSNL Postpaid", color: "bg-[#00843D]", textColor: "text-white", initial: "B" },
];

interface BillDetails {
  customerName: string;
  billNumber: string;
  billDate: string;
  dueDate: string;
  billAmount: number;
  planName: string;
  dataUsed: string;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";

export default function MobilePostpaid() {
  const [selectedOperator, setSelectedOperator] = useState<string | null>(null);
  const [mobileNumber, setMobileNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);

  const selectedOperatorDetails = operators.find((op) => op.id === selectedOperator);

  const isFormValid = () => {
    return selectedOperator && mobileNumber.length === 10;
  };

  const handleFetchBill = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setBillDetails({
          customerName: "Amit Sharma",
          billNumber: `${selectedOperator?.toUpperCase()}${Date.now().toString().slice(-8)}`,
          billDate: "01 Jan 2025",
          dueDate: "15 Jan 2025",
          billAmount: 799,
          planName: "Unlimited Plus",
          dataUsed: "45.2 GB",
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
    setSelectedOperator(null);
    setMobileNumber("");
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
          <span className="text-foreground">Mobile Postpaid</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Bill Payment Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{billDetails?.billAmount} paid for {mobileNumber}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Operator</span>
                <span className="font-medium truncate ml-2 max-w-[50%]">{selectedOperatorDetails?.name}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Mobile Number</span>
                <span className="font-mono font-medium">{mobileNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,431</span>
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
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to {selectedOperatorDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Bill Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Getting bill from {selectedOperatorDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Smartphone className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Mobile Postpaid</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Pay your postpaid mobile bill</p>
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

                  {/* Bill Details Card */}
                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between pb-2.5 sm:pb-3 border-b border-border">
                      <div className="min-w-0 flex-1">
                        <p className="text-xs sm:text-sm text-muted-foreground">Customer Name</p>
                        <p className="font-semibold text-base sm:text-lg truncate">{billDetails.customerName}</p>
                      </div>
                      <div className="text-right ml-2">
                        <p className="text-xs sm:text-sm text-muted-foreground">Mobile</p>
                        <p className="font-mono font-medium text-xs sm:text-sm">{mobileNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Bill Number</p>
                        <p className="font-medium truncate">{billDetails.billNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Bill Date</p>
                        <p className="font-medium">{billDetails.billDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Plan</p>
                        <p className="font-medium truncate">{billDetails.planName}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Data Used</p>
                        <p className="font-medium">{billDetails.dataUsed}</p>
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

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Pay ₹{billDetails.billAmount}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* Operator Selection */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Operator</Label>
                    <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                      {operators.map((op) => (
                        <button
                          key={op.id}
                          onClick={() => setSelectedOperator(op.id)}
                          className={cn(
                            "p-2 sm:p-3 rounded-xl border text-center transition-all",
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
                          <p className="text-[10px] sm:text-xs font-medium mt-1 sm:mt-2">{op.name.split(" ")[0]}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Number Input */}
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="mobile" className="text-xs sm:text-sm">Mobile Number</Label>
                    <Input
                      id="mobile"
                      type="tel"
                      placeholder="Enter 10 digit mobile number"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="text-sm sm:text-lg h-10 sm:h-12"
                    />
                    {mobileNumber.length > 0 && mobileNumber.length < 10 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {10 - mobileNumber.length} more digits needed
                      </p>
                    )}
                  </div>

                  {/* Fetch Bill Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchBill}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Fetch Bill
                  </Button>

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Enter the postpaid mobile number registered with the selected operator.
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
                    <span className="text-muted-foreground">Operator</span>
                    <span className="font-medium truncate ml-2 max-w-[50%]">{selectedOperatorDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobile</span>
                    <span className="font-mono font-medium">{mobileNumber || "—"}</span>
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

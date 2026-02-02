import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  CreditCard,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
  IndianRupee,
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

const banks = [
  { id: "hdfc", name: "HDFC Bank", color: "bg-[#004C8F]", textColor: "text-white", initial: "HDFC" },
  { id: "icici", name: "ICICI Bank", color: "bg-[#F58220]", textColor: "text-white", initial: "ICICI" },
  { id: "sbi", name: "SBI Card", color: "bg-[#22409A]", textColor: "text-white", initial: "SBI" },
  { id: "axis", name: "Axis Bank", color: "bg-[#97144D]", textColor: "text-white", initial: "Axis" },
  { id: "kotak", name: "Kotak Mahindra", color: "bg-[#ED1C24]", textColor: "text-white", initial: "KM" },
  { id: "citi", name: "Citi Bank", color: "bg-[#003B70]", textColor: "text-white", initial: "Citi" },
  { id: "amex", name: "American Express", color: "bg-[#006FCF]", textColor: "text-white", initial: "Amex" },
  { id: "rbl", name: "RBL Bank", color: "bg-[#21409A]", textColor: "text-white", initial: "RBL" },
  { id: "yes", name: "Yes Bank", color: "bg-[#0066B3]", textColor: "text-white", initial: "Yes" },
];

interface BillDetails {
  cardHolderName: string;
  cardNumber: string;
  totalDue: number;
  minimumDue: number;
  dueDate: string;
  statementDate: string;
  lastPayment: number;
  lastPaymentDate: string;
}

type PaymentOption = "total" | "minimum" | "custom";
type Step = "input" | "fetching" | "payment" | "confirm" | "processing" | "success";

export default function CreditCardBill() {
  const [selectedBank, setSelectedBank] = useState<string>("");
  const [cardNumber, setCardNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);
  const [paymentOption, setPaymentOption] = useState<PaymentOption>("total");
  const [customAmount, setCustomAmount] = useState("");

  const selectedBankDetails = banks.find((b) => b.id === selectedBank);

  const getPaymentAmount = () => {
    if (!billDetails) return 0;
    switch (paymentOption) {
      case "total":
        return billDetails.totalDue;
      case "minimum":
        return billDetails.minimumDue;
      case "custom":
        return parseInt(customAmount) || 0;
    }
  };

  const finalAmount = getPaymentAmount();
  const commission = finalAmount * 0.005;

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 16);
    return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
  };

  const isFormValid = () => {
    return selectedBank && cardNumber.replace(/\s/g, "").length >= 15;
  };

  const handleFetchBill = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setBillDetails({
          cardHolderName: "Anita Desai",
          cardNumber: cardNumber,
          totalDue: 45750,
          minimumDue: 2288,
          dueDate: "15 Feb 2025",
          statementDate: "25 Jan 2025",
          lastPayment: 35000,
          lastPaymentDate: "18 Dec 2024",
        });
        setStep("payment");
      }, 1500);
    }
  };

  const handleProceed = () => {
    if (finalAmount >= billDetails!.minimumDue) {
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
    setSelectedBank("");
    setCardNumber("");
    setStep("input");
    setBillDetails(null);
    setPaymentOption("total");
    setCustomAmount("");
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
          <span className="text-foreground">Credit Card Bill</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">
              ₹{finalAmount.toLocaleString()} paid for {selectedBankDetails?.name} Credit Card
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">CC{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Bank</span>
                <span className="font-medium">{selectedBankDetails?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Card</span>
                <span className="font-mono font-medium">**** {cardNumber.slice(-4)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Amount Paid</span>
                <span className="font-bold">₹{finalAmount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹{(45230 - finalAmount).toLocaleString()}</span>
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
            <p className="text-muted-foreground">Connecting to {selectedBankDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Bill Details</h2>
            <p className="text-muted-foreground">Getting statement from {selectedBankDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <CreditCard className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Credit Card Bill</h1>
                  <p className="text-sm text-muted-foreground">Pay credit card bill instantly</p>
                </div>
              </div>

              {step === "confirm" ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("payment")}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Card Holder</span>
                      <span className="font-medium">{billDetails?.cardHolderName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Card Number</span>
                      <span className="font-mono font-medium">**** **** **** {cardNumber.slice(-4)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bank</span>
                      <span className="font-medium">{selectedBankDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Payment Amount</span>
                      <span className="font-bold text-lg">₹{finalAmount.toLocaleString()}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    onClick={handleConfirm}
                  >
                    Confirm & Pay ₹{finalAmount.toLocaleString()}
                  </Button>
                </div>
              ) : step === "payment" && billDetails ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("input");
                      setBillDetails(null);
                    }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change card
                  </button>

                  {/* Bill Details Card */}
                  <div className="bg-muted/50 rounded-xl p-4 space-y-4">
                    <div className="flex items-center justify-between pb-3 border-b border-border">
                      <div>
                        <p className="text-sm text-muted-foreground">Card Holder</p>
                        <p className="font-semibold text-lg">{billDetails.cardHolderName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Card</p>
                        <p className="font-mono font-medium">**** {cardNumber.slice(-4)}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Total Due</p>
                        <p className="font-bold text-lg text-foreground">₹{billDetails.totalDue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Minimum Due</p>
                        <p className="font-bold text-lg">₹{billDetails.minimumDue.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Statement Date</p>
                        <p className="font-medium">{billDetails.statementDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Due Date</p>
                        <p className="font-medium flex items-center gap-1 text-warning">
                          <Calendar className="w-3 h-3" />
                          {billDetails.dueDate}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div className="space-y-3">
                    <Label>Select Payment Amount</Label>
                    <div className="space-y-2">
                      <button
                        onClick={() => {
                          setPaymentOption("total");
                          setCustomAmount("");
                        }}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                          paymentOption === "total"
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <div>
                          <p className="font-medium">Total Amount Due</p>
                          <p className="text-sm text-muted-foreground">Pay full outstanding</p>
                        </div>
                        <span className="font-bold text-lg">₹{billDetails.totalDue.toLocaleString()}</span>
                      </button>

                      <button
                        onClick={() => {
                          setPaymentOption("minimum");
                          setCustomAmount("");
                        }}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                          paymentOption === "minimum"
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <div>
                          <p className="font-medium">Minimum Amount Due</p>
                          <p className="text-sm text-muted-foreground">Avoid late fee</p>
                        </div>
                        <span className="font-bold text-lg">₹{billDetails.minimumDue.toLocaleString()}</span>
                      </button>

                      <button
                        onClick={() => setPaymentOption("custom")}
                        className={cn(
                          "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                          paymentOption === "custom"
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <div>
                          <p className="font-medium">Custom Amount</p>
                          <p className="text-sm text-muted-foreground">Pay any amount</p>
                        </div>
                        <IndianRupee className="w-5 h-5 text-muted-foreground" />
                      </button>
                    </div>

                    {paymentOption === "custom" && (
                      <div className="relative mt-3">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                        <Input
                          type="number"
                          placeholder={`Min ₹${billDetails.minimumDue}`}
                          value={customAmount}
                          onChange={(e) => setCustomAmount(e.target.value)}
                          className="pl-8 h-12"
                        />
                      </div>
                    )}
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={finalAmount < billDetails.minimumDue}
                    onClick={handleProceed}
                  >
                    Proceed to Pay ₹{finalAmount.toLocaleString()}
                  </Button>

                  {finalAmount > 0 && finalAmount < billDetails.minimumDue && (
                    <p className="text-sm text-destructive text-center">
                      Amount must be at least ₹{billDetails.minimumDue.toLocaleString()} (minimum due)
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Bank Selection */}
                  <div className="space-y-2">
                    <Label>Select Bank</Label>
                    <Select value={selectedBank} onValueChange={setSelectedBank}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your bank" />
                      </SelectTrigger>
                      <SelectContent>
                        {banks.map((bank) => (
                          <SelectItem key={bank.id} value={bank.id}>
                            <span className="flex items-center gap-2">
                              <span className={cn(
                                "w-6 h-6 rounded flex items-center justify-center text-[8px] font-bold",
                                bank.color,
                                bank.textColor
                              )}>
                                {bank.initial}
                              </span>
                              <span>{bank.name}</span>
                            </span>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Card Number Input */}
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber">Credit Card Number</Label>
                    <Input
                      id="cardNumber"
                      type="text"
                      placeholder="XXXX XXXX XXXX XXXX"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                      className="text-lg h-12 font-mono tracking-wider"
                    />
                    {cardNumber.length > 0 && cardNumber.replace(/\s/g, "").length < 15 && (
                      <p className="text-sm text-muted-foreground">
                        Enter valid card number
                      </p>
                    )}
                  </div>

                  {/* Fetch Bill Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchBill}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Fetch Bill Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Enter the 16-digit credit card number. Only the last 4 digits will be displayed for security.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Payment Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium">{selectedBankDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Card</span>
                    <span className="font-mono font-medium">
                      {cardNumber ? `**** ${cardNumber.slice(-4)}` : "—"}
                    </span>
                  </div>

                  {billDetails && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Card Holder</span>
                        <span className="font-medium">{billDetails.cardHolderName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Total Due</span>
                        <span className="font-medium">₹{billDetails.totalDue.toLocaleString()}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payment Amount</span>
                        <span className="font-medium">₹{finalAmount.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.5%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{finalAmount.toLocaleString()}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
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

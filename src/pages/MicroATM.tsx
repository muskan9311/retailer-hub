import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Building,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  CreditCard,
  AlertCircle,
  Banknote,
  Receipt,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const transactionTypes = [
  {
    id: "withdrawal",
    name: "Cash Withdrawal",
    icon: Banknote,
    description: "Withdraw cash using debit card",
    commission: "0.50%",
  },
  {
    id: "balance",
    name: "Balance Inquiry",
    icon: Receipt,
    description: "Check account balance",
    commission: "₹3",
  },
];

const quickAmounts = [500, 1000, 2000, 3000, 5000, 10000];

type Step = "input" | "card" | "processing" | "success";
type TransactionType = "withdrawal" | "balance";

export default function MicroATM() {
  const [selectedTransaction, setSelectedTransaction] = useState<TransactionType>("withdrawal");
  const [mobileNumber, setMobileNumber] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [cardStatus, setCardStatus] = useState<"waiting" | "reading" | "pin" | "success">("waiting");
  const [pin, setPin] = useState("");

  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const isFormValid = () => {
    const mobileValid = mobileNumber.length === 10;
    if (selectedTransaction === "withdrawal") {
      return mobileValid && finalAmount >= 100;
    }
    return mobileValid;
  };

  const handleProceed = () => {
    if (isFormValid()) {
      setStep("card");
      setCardStatus("waiting");
    }
  };

  const handleCardInsert = () => {
    setCardStatus("reading");
    setTimeout(() => {
      setCardStatus("pin");
    }, 1500);
  };

  const handlePinSubmit = () => {
    if (pin.length === 4) {
      setCardStatus("success");
      setTimeout(() => {
        setStep("processing");
        setTimeout(() => {
          setStep("success");
        }, 2000);
      }, 1000);
    }
  };

  const handleReset = () => {
    setMobileNumber("");
    setSelectedAmount(null);
    setCustomAmount("");
    setStep("input");
    setCardStatus("waiting");
    setPin("");
  };

  const getCommission = () => {
    if (selectedTransaction === "withdrawal") {
      return finalAmount * 0.005;
    }
    return 3;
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
          <span className="text-foreground">Micro ATM</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {selectedTransaction === "withdrawal" ? "Withdrawal Successful!" : "Balance Inquiry Complete!"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {selectedTransaction === "withdrawal"
                ? `₹${finalAmount.toLocaleString()} withdrawn successfully`
                : "Account balance fetched successfully"}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">ATM{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">RRN Number</span>
                <span className="font-mono font-medium">{Math.floor(Math.random() * 900000000000) + 100000000000}</span>
              </div>
              {selectedTransaction === "withdrawal" && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">₹{finalAmount.toLocaleString()}</span>
                </div>
              )}
              {selectedTransaction === "balance" && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Available Balance</span>
                  <span className="font-bold text-success">₹32,450.00</span>
                </div>
              )}
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{getCommission().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Card</span>
                <span className="font-mono">****4532</span>
              </div>
            </div>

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
            <p className="text-muted-foreground">Connecting to bank server...</p>
          </div>
        ) : step === "card" ? (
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
                "w-32 h-20 rounded-xl flex items-center justify-center mx-auto mb-6 transition-all duration-500 border-2",
                cardStatus === "waiting" && "bg-muted border-dashed border-muted-foreground/30",
                cardStatus === "reading" && "bg-accent/20 border-accent animate-pulse",
                cardStatus === "pin" && "bg-accent/10 border-accent",
                cardStatus === "success" && "bg-success/20 border-success"
              )}
            >
              {cardStatus === "success" ? (
                <CheckCircle2 className="w-10 h-10 text-success" />
              ) : (
                <CreditCard
                  className={cn(
                    "w-10 h-10",
                    cardStatus === "waiting" && "text-muted-foreground",
                    cardStatus === "reading" && "text-accent",
                    cardStatus === "pin" && "text-accent"
                  )}
                />
              )}
            </div>

            <h2 className="text-xl font-bold text-foreground mb-2">
              {cardStatus === "waiting" && "Insert Debit Card"}
              {cardStatus === "reading" && "Reading Card..."}
              {cardStatus === "pin" && "Enter PIN"}
              {cardStatus === "success" && "Card Verified!"}
            </h2>
            <p className="text-muted-foreground mb-6">
              {cardStatus === "waiting" && "Insert customer's debit card into the Micro ATM device"}
              {cardStatus === "reading" && "Please wait while we read the card details"}
              {cardStatus === "pin" && "Enter the 4-digit ATM PIN"}
              {cardStatus === "success" && "Processing your transaction"}
            </p>

            {cardStatus === "waiting" && (
              <Button
                className="bg-accent hover:bg-accent/90 text-accent-foreground"
                onClick={handleCardInsert}
              >
                <CreditCard className="w-4 h-4 mr-2" />
                Card Inserted
              </Button>
            )}

            {cardStatus === "pin" && (
              <div className="max-w-xs mx-auto">
                <Input
                  type="password"
                  placeholder="Enter 4-digit PIN"
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, "").slice(0, 4))}
                  className="text-center text-2xl tracking-[1em] h-14 mb-4"
                  maxLength={4}
                />
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
                  disabled={pin.length !== 4}
                  onClick={handlePinSubmit}
                >
                  Submit PIN
                </Button>
              </div>
            )}

            <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
              <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
              <p className="text-left">
                Ensure the Micro ATM device is connected and functioning properly. Only accept cards with chip for secure transactions.
              </p>
            </div>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Building className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Micro ATM</h1>
                  <p className="text-sm text-muted-foreground">Card-based banking transactions</p>
                </div>
              </div>

              <div className="space-y-6">
                {/* Transaction Type Selection */}
                <div className="space-y-2">
                  <Label>Transaction Type</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {transactionTypes.map((type) => (
                      <button
                        key={type.id}
                        onClick={() => setSelectedTransaction(type.id as TransactionType)}
                        className={cn(
                          "p-4 rounded-xl border text-left transition-all",
                          selectedTransaction === type.id
                            ? "border-accent bg-accent/5"
                            : "border-border hover:border-accent/50"
                        )}
                      >
                        <type.icon
                          className={cn(
                            "w-6 h-6 mb-2",
                            selectedTransaction === type.id ? "text-accent" : "text-muted-foreground"
                          )}
                        />
                        <p className="font-medium text-sm">{type.name}</p>
                        <p className="text-xs text-muted-foreground">{type.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile Number Input */}
                <div className="space-y-2">
                  <Label htmlFor="mobile">Customer Mobile Number</Label>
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

                {/* Amount Selection (only for withdrawal) */}
                {selectedTransaction === "withdrawal" && (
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
                  <CreditCard className="w-5 h-5 mr-2" />
                  Proceed to Card
                </Button>
              </div>
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Transaction Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Transaction</span>
                    <Badge variant="secondary">
                      {transactionTypes.find((t) => t.id === selectedTransaction)?.name}
                    </Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mobile</span>
                    <span className="font-medium">{mobileNumber || "—"}</span>
                  </div>
                  {selectedTransaction === "withdrawal" && (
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
                  {selectedTransaction === "balance" && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission</span>
                        <span className="text-success font-medium">+₹3.00</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-6 p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                <div className="mt-4 p-3 bg-accent/10 rounded-xl text-xs flex items-start gap-2">
                  <CreditCard className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <p>Accepts all RuPay, Visa, and Mastercard debit cards with chip.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

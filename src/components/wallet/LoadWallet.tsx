import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowDownRight, QrCode, Building, CheckCircle2, Loader2, Copy, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const quickAmounts = [1000, 2000, 5000, 10000, 20000, 50000];

type PaymentMethod = "upi" | "netbanking";
type Step = "input" | "payment" | "processing" | "success";

export function LoadWallet() {
  const [amount, setAmount] = useState("");
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("upi");
  const [step, setStep] = useState<Step>("input");
  const [showDialog, setShowDialog] = useState(false);

  const finalAmount = selectedAmount || (amount ? parseInt(amount) : 0);

  const handleQuickSelect = (amt: number) => {
    setSelectedAmount(amt);
    setAmount("");
  };

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setSelectedAmount(null);
  };

  const handleProceed = () => {
    if (finalAmount >= 100) {
      setShowDialog(true);
      setStep("payment");
    }
  };

  const handlePaymentConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2500);
  };

  const handleClose = () => {
    setShowDialog(false);
    setStep("input");
    setAmount("");
    setSelectedAmount(null);
  };

  const upiId = "retailerhub@ybl";

  return (
    <>
      <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
        <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4 flex items-center gap-2">
          <ArrowDownRight className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
          Load Wallet
        </h2>

        <div className="space-y-3 sm:space-y-4">
          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Amount</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm sm:text-base">₹</span>
              <Input
                type="number"
                placeholder="Enter amount"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                className="h-10 sm:h-12 pl-7 sm:pl-8 text-base sm:text-lg"
              />
            </div>
            {finalAmount > 0 && finalAmount < 100 && (
              <p className="text-xs sm:text-sm text-destructive">Minimum amount is ₹100</p>
            )}
          </div>

          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Quick Select</Label>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {quickAmounts.map((amt) => (
                <button
                  key={amt}
                  onClick={() => handleQuickSelect(amt)}
                  className={cn("amount-chip text-center text-xs sm:text-sm py-2 sm:py-2.5", selectedAmount === amt && "active")}
                >
                  ₹{amt.toLocaleString("en-IN")}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-xs sm:text-sm">Payment Method</Label>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setPaymentMethod("upi")}
                className={cn(
                  "p-2.5 sm:p-3 rounded-lg sm:rounded-xl border text-center transition-all",
                  paymentMethod === "upi"
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50"
                )}
              >
                <QrCode className={cn("w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1", paymentMethod === "upi" ? "text-accent" : "text-muted-foreground")} />
                <span className="text-xs sm:text-sm font-medium">UPI / QR</span>
              </button>
              <button
                onClick={() => setPaymentMethod("netbanking")}
                className={cn(
                  "p-2.5 sm:p-3 rounded-lg sm:rounded-xl border text-center transition-all",
                  paymentMethod === "netbanking"
                    ? "border-accent bg-accent/5"
                    : "border-border hover:border-accent/50"
                )}
              >
                <Building className={cn("w-4 h-4 sm:w-5 sm:h-5 mx-auto mb-1", paymentMethod === "netbanking" ? "text-accent" : "text-muted-foreground")} />
                <span className="text-xs sm:text-sm font-medium">Net Banking</span>
              </button>
            </div>
          </div>

          <Button
            className="w-full h-10 sm:h-12 bg-accent hover:bg-accent/90 text-accent-foreground text-sm sm:text-base"
            disabled={finalAmount < 100}
            onClick={handleProceed}
          >
            Proceed to Pay {finalAmount >= 100 && `₹${finalAmount.toLocaleString("en-IN")}`}
          </Button>
        </div>
      </div>

      {/* Payment Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {step === "payment" && "Complete Payment"}
              {step === "processing" && "Processing..."}
              {step === "success" && "Payment Successful!"}
            </DialogTitle>
          </DialogHeader>

          {step === "payment" && (
            <div className="space-y-6 py-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-foreground">₹{finalAmount.toLocaleString("en-IN")}</p>
                <p className="text-sm text-muted-foreground">Amount to be added</p>
              </div>

              {paymentMethod === "upi" ? (
                <div className="space-y-4">
                  {/* QR Code Placeholder */}
                  <div className="w-48 h-48 mx-auto bg-muted rounded-xl flex items-center justify-center">
                    <div className="text-center">
                      <QrCode className="w-24 h-24 mx-auto text-foreground" />
                      <p className="text-xs text-muted-foreground mt-2">Scan QR Code</p>
                    </div>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-muted-foreground mb-2">Or pay using UPI ID</p>
                    <div className="flex items-center justify-center gap-2 p-3 bg-muted rounded-lg">
                      <span className="font-mono font-medium">{upiId}</span>
                      <button
                        onClick={() => navigator.clipboard.writeText(upiId)}
                        className="p-1 hover:bg-background rounded"
                      >
                        <Copy className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-warning/10 rounded-xl text-xs flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-warning" />
                    <p className="text-warning-foreground">
                      After payment, click "I've Paid" below. Wallet will be updated within 2-5 minutes.
                    </p>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90"
                    onClick={handlePaymentConfirm}
                  >
                    I've Paid ₹{finalAmount.toLocaleString("en-IN")}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-3">
                    {["HDFC Bank", "ICICI Bank", "SBI", "Axis Bank", "Kotak Bank"].map((bank) => (
                      <button
                        key={bank}
                        onClick={handlePaymentConfirm}
                        className="w-full p-3 rounded-xl border border-border hover:border-accent hover:bg-accent/5 text-left transition-all"
                      >
                        <span className="font-medium">{bank}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    You will be redirected to your bank's website
                  </p>
                </div>
              )}
            </div>
          )}

          {step === "processing" && (
            <div className="py-12 text-center">
              <Loader2 className="w-16 h-16 mx-auto text-accent animate-spin mb-4" />
              <p className="text-muted-foreground">Verifying your payment...</p>
            </div>
          )}

          {step === "success" && (
            <div className="py-8 text-center">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-2">₹{finalAmount.toLocaleString("en-IN")} Added!</h3>
              <p className="text-muted-foreground mb-6">Your wallet has been credited successfully</p>

              <div className="bg-muted/50 rounded-xl p-4 mb-6 text-left">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Transaction ID</span>
                  <span className="font-mono">WL{Date.now().toString().slice(-8)}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Amount Added</span>
                  <span className="font-medium text-success">+₹{finalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">New Balance</span>
                  <span className="font-bold">₹{(45230 + finalAmount).toLocaleString("en-IN")}</span>
                </div>
              </div>

              <Button onClick={handleClose} className="w-full">
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}

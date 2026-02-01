import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowUpRight, Building, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const savedAccounts = [
  { id: "1", name: "HDFC Savings", number: "****4532", bank: "HDFC Bank" },
  { id: "2", name: "SBI Current", number: "****7891", bank: "State Bank of India" },
];

type Step = "input" | "confirm" | "processing" | "success";
type TransferType = "wallet" | "aeps";

interface TransferMoneyProps {
  walletBalance: number;
  aepsBalance: number;
}

export function TransferMoney({ walletBalance, aepsBalance }: TransferMoneyProps) {
  const [showDialog, setShowDialog] = useState(false);
  const [transferType, setTransferType] = useState<TransferType>("wallet");
  const [amount, setAmount] = useState("");
  const [selectedAccount, setSelectedAccount] = useState("");
  const [step, setStep] = useState<Step>("input");

  const finalAmount = amount ? parseInt(amount) : 0;
  const maxAmount = transferType === "wallet" ? walletBalance : aepsBalance;

  const handleOpen = (type: TransferType) => {
    setTransferType(type);
    setShowDialog(true);
    setStep("input");
    setAmount("");
    setSelectedAccount("");
  };

  const handleProceed = () => {
    if (finalAmount >= 100 && finalAmount <= maxAmount && selectedAccount) {
      setStep("confirm");
    }
  };

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2500);
  };

  const handleClose = () => {
    setShowDialog(false);
    setStep("input");
    setAmount("");
    setSelectedAccount("");
  };

  const selectedAccountDetails = savedAccounts.find((a) => a.id === selectedAccount);

  return (
    <>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>
              {step === "input" && `Transfer to Bank`}
              {step === "confirm" && "Confirm Transfer"}
              {step === "processing" && "Processing..."}
              {step === "success" && "Transfer Successful!"}
            </DialogTitle>
          </DialogHeader>

          {step === "input" && (
            <div className="space-y-4 py-4">
              {/* Transfer From */}
              <div className="p-4 bg-muted/50 rounded-xl">
                <p className="text-sm text-muted-foreground mb-1">Transfer From</p>
                <div className="flex justify-between items-center">
                  <span className="font-medium">
                    {transferType === "wallet" ? "Main Wallet" : "AEPS Balance"}
                  </span>
                  <span className="font-bold">₹{maxAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>

              {/* Select Account */}
              <div className="space-y-2">
                <Label>Select Bank Account</Label>
                <Select value={selectedAccount} onValueChange={setSelectedAccount}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Choose account" />
                  </SelectTrigger>
                  <SelectContent>
                    {savedAccounts.map((account) => (
                      <SelectItem key={account.id} value={account.id}>
                        <div className="flex items-center gap-2">
                          <span>{account.name}</span>
                          <span className="text-muted-foreground">{account.number}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <Button variant="link" className="p-0 h-auto text-accent text-sm">
                  + Add New Bank Account
                </Button>
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <Label>Amount to Transfer</Label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">₹</span>
                  <Input
                    type="number"
                    placeholder="Enter amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="h-12 pl-8 text-lg"
                  />
                </div>
                {finalAmount > maxAmount && (
                  <p className="text-sm text-destructive">Insufficient balance</p>
                )}
                {finalAmount > 0 && finalAmount < 100 && (
                  <p className="text-sm text-destructive">Minimum transfer is ₹100</p>
                )}
                <div className="flex gap-2">
                  {[1000, 5000, 10000].map((amt) => (
                    <button
                      key={amt}
                      onClick={() => setAmount(amt.toString())}
                      disabled={amt > maxAmount}
                      className={cn(
                        "amount-chip text-xs",
                        amt > maxAmount && "opacity-50 cursor-not-allowed"
                      )}
                    >
                      ₹{amt.toLocaleString("en-IN")}
                    </button>
                  ))}
                  <button
                    onClick={() => setAmount(maxAmount.toString())}
                    className="amount-chip text-xs"
                  >
                    Max
                  </button>
                </div>
              </div>

              <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground">
                <p>Transfer typically takes 1-2 hours on business days. IMPS charges may apply.</p>
              </div>

              <Button
                className="w-full h-12 bg-accent hover:bg-accent/90"
                disabled={finalAmount < 100 || finalAmount > maxAmount || !selectedAccount}
                onClick={handleProceed}
              >
                Continue
              </Button>
            </div>
          )}

          {step === "confirm" && (
            <div className="space-y-4 py-4">
              <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">From</span>
                  <span className="font-medium">
                    {transferType === "wallet" ? "Main Wallet" : "AEPS Balance"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">To</span>
                  <span className="font-medium">{selectedAccountDetails?.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Bank</span>
                  <span className="font-medium">{selectedAccountDetails?.bank}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Account</span>
                  <span className="font-mono">{selectedAccountDetails?.number}</span>
                </div>
                <hr className="border-border" />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="text-xl font-bold">₹{finalAmount.toLocaleString("en-IN")}</span>
                </div>
              </div>

              <div className="p-3 bg-warning/10 rounded-xl text-xs flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-warning" />
                <p className="text-warning-foreground">
                  Please verify the account details carefully. Transfers cannot be reversed.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="outline" onClick={() => setStep("input")}>
                  Back
                </Button>
                <Button className="bg-accent hover:bg-accent/90" onClick={handleConfirm}>
                  Confirm Transfer
                </Button>
              </div>
            </div>
          )}

          {step === "processing" && (
            <div className="py-12 text-center">
              <Loader2 className="w-16 h-16 mx-auto text-accent animate-spin mb-4" />
              <p className="text-muted-foreground">Processing your transfer...</p>
            </div>
          )}

          {step === "success" && (
            <div className="py-8 text-center">
              <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>
              <h3 className="text-xl font-bold mb-2">Transfer Initiated!</h3>
              <p className="text-muted-foreground mb-6">
                ₹{finalAmount.toLocaleString("en-IN")} will be credited to your bank account
              </p>

              <div className="bg-muted/50 rounded-xl p-4 mb-6 text-left">
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Reference ID</span>
                  <span className="font-mono">TF{Date.now().toString().slice(-8)}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">Amount</span>
                  <span className="font-medium">₹{finalAmount.toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-muted-foreground">To Account</span>
                  <span className="font-mono">{selectedAccountDetails?.number}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Expected By</span>
                  <span className="font-medium">Within 2 hours</span>
                </div>
              </div>

              <Button onClick={handleClose} className="w-full">
                Done
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Hidden component - methods exposed via prop */}
      <div className="hidden">
        <button id="transfer-wallet" onClick={() => handleOpen("wallet")} />
        <button id="transfer-aeps" onClick={() => handleOpen("aeps")} />
      </div>
    </>
  );
}

// Export the trigger function to be used by parent
export const openTransferDialog = (type: "wallet" | "aeps") => {
  const button = document.getElementById(`transfer-${type}`);
  if (button) button.click();
};

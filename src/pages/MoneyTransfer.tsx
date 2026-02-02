import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Send,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Plus,
  User,
  Building2,
  AlertCircle,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";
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

interface Beneficiary {
  id: string;
  name: string;
  accountNumber: string;
  ifsc: string;
  bankName: string;
  verified: boolean;
}

interface Sender {
  name: string;
  mobile: string;
  kycStatus: "full" | "min";
  dailyLimit: number;
  usedLimit: number;
}

const banks = [
  { id: "sbi", name: "State Bank of India", shortCode: "SBIN" },
  { id: "hdfc", name: "HDFC Bank", shortCode: "HDFC" },
  { id: "icici", name: "ICICI Bank", shortCode: "ICIC" },
  { id: "axis", name: "Axis Bank", shortCode: "UTIB" },
  { id: "pnb", name: "Punjab National Bank", shortCode: "PUNB" },
  { id: "bob", name: "Bank of Baroda", shortCode: "BARB" },
  { id: "kotak", name: "Kotak Mahindra Bank", shortCode: "KKBK" },
  { id: "canara", name: "Canara Bank", shortCode: "CNRB" },
];

const quickAmounts = [500, 1000, 2000, 5000, 10000, 25000];

// Mock existing beneficiaries
const mockBeneficiaries: Beneficiary[] = [
  {
    id: "1",
    name: "Suresh Kumar",
    accountNumber: "1234567890123",
    ifsc: "SBIN0001234",
    bankName: "State Bank of India",
    verified: true,
  },
  {
    id: "2",
    name: "Priya Sharma",
    accountNumber: "9876543210987",
    ifsc: "HDFC0004567",
    bankName: "HDFC Bank",
    verified: true,
  },
];

type Step = "sender" | "beneficiary" | "amount" | "confirm" | "processing" | "success";
type TransferMode = "IMPS" | "NEFT";

export default function MoneyTransfer() {
  const [step, setStep] = useState<Step>("sender");
  const [senderMobile, setSenderMobile] = useState("");
  const [sender, setSender] = useState<Sender | null>(null);
  const [beneficiaries, setBeneficiaries] = useState<Beneficiary[]>(mockBeneficiaries);
  const [selectedBeneficiary, setSelectedBeneficiary] = useState<Beneficiary | null>(null);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState("");
  const [transferMode, setTransferMode] = useState<TransferMode>("IMPS");
  const [showAddBeneficiary, setShowAddBeneficiary] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // New beneficiary form
  const [newBeneName, setNewBeneName] = useState("");
  const [newBeneAccount, setNewBeneAccount] = useState("");
  const [newBeneConfirmAccount, setNewBeneConfirmAccount] = useState("");
  const [newBeneIfsc, setNewBeneIfsc] = useState("");
  const [newBeneBank, setNewBeneBank] = useState("");

  const finalAmount = selectedAmount || (customAmount ? parseInt(customAmount) : 0);

  const filteredBeneficiaries = beneficiaries.filter(
    (b) =>
      b.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.accountNumber.includes(searchQuery)
  );

  const handleVerifySender = () => {
    if (senderMobile.length === 10) {
      // Simulate sender verification
      setTimeout(() => {
        setSender({
          name: "Ramesh Patel",
          mobile: senderMobile,
          kycStatus: "full",
          dailyLimit: 200000,
          usedLimit: 25000,
        });
        setStep("beneficiary");
      }, 1000);
    }
  };

  const handleSelectBeneficiary = (beneficiary: Beneficiary) => {
    setSelectedBeneficiary(beneficiary);
    setStep("amount");
  };

  const handleAddBeneficiary = () => {
    if (
      newBeneName &&
      newBeneAccount &&
      newBeneAccount === newBeneConfirmAccount &&
      newBeneIfsc &&
      newBeneBank
    ) {
      const selectedBankDetails = banks.find((b) => b.id === newBeneBank);
      const newBene: Beneficiary = {
        id: Date.now().toString(),
        name: newBeneName,
        accountNumber: newBeneAccount,
        ifsc: newBeneIfsc.toUpperCase(),
        bankName: selectedBankDetails?.name || "",
        verified: false,
      };
      setBeneficiaries([newBene, ...beneficiaries]);
      setShowAddBeneficiary(false);
      setNewBeneName("");
      setNewBeneAccount("");
      setNewBeneConfirmAccount("");
      setNewBeneIfsc("");
      setNewBeneBank("");
      // Auto-select the new beneficiary
      handleSelectBeneficiary(newBene);
    }
  };

  const handleProceedToConfirm = () => {
    if (finalAmount >= 100 && finalAmount <= (sender?.dailyLimit || 0) - (sender?.usedLimit || 0)) {
      setStep("confirm");
    }
  };

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2500);
  };

  const handleReset = () => {
    setSenderMobile("");
    setSender(null);
    setSelectedBeneficiary(null);
    setSelectedAmount(null);
    setCustomAmount("");
    setStep("sender");
  };

  const getCommission = () => {
    if (finalAmount <= 1000) return 10;
    if (finalAmount <= 5000) return 15;
    if (finalAmount <= 10000) return 20;
    if (finalAmount <= 25000) return 25;
    return 30;
  };

  const remainingLimit = sender ? sender.dailyLimit - sender.usedLimit : 0;

  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Money Transfer</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Transfer Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{finalAmount.toLocaleString()} sent to {selectedBeneficiary?.name}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">DMT{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">UTR Number</span>
                <span className="font-mono font-medium text-[10px] sm:text-sm">{Math.floor(Math.random() * 900000000000) + 100000000000}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transfer Mode</span>
                <Badge variant="secondary" className="text-[10px] sm:text-xs">{transferMode}</Badge>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Beneficiary A/C</span>
                <span className="font-mono font-medium">
                  ****{selectedBeneficiary?.accountNumber.slice(-4)}
                </span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{getCommission().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,680</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Transfer
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Transfer</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Initiating {transferMode} transfer to {selectedBeneficiary?.bankName}...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Send className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Money Transfer</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Domestic Money Transfer (DMT)</p>
                </div>
              </div>

              {/* Step Indicator */}
              <div className="flex items-center gap-1 sm:gap-2 mb-4 sm:mb-6 overflow-x-auto">
                {["Sender", "Beneficiary", "Amount", "Confirm"].map((label, index) => {
                  const stepIndex = ["sender", "beneficiary", "amount", "confirm"].indexOf(step);
                  const isActive = index <= stepIndex;
                  const isCurrent = index === stepIndex;
                  return (
                    <div key={label} className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                      <div
                        className={cn(
                          "w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-xs sm:text-sm font-medium transition-colors",
                          isActive
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground",
                          isCurrent && "ring-2 ring-accent ring-offset-1 sm:ring-offset-2"
                        )}
                      >
                        {index + 1}
                      </div>
                      <span className={cn("text-xs sm:text-sm hidden sm:block", isActive ? "text-foreground" : "text-muted-foreground")}>
                        {label}
                      </span>
                      {index < 3 && <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />}
                    </div>
                  );
                })}
              </div>

              {/* Step: Sender Verification */}
              {step === "sender" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <div className="space-y-2">
                    <Label htmlFor="senderMobile" className="text-xs sm:text-sm">Sender Mobile Number</Label>
                    <Input
                      id="senderMobile"
                      type="tel"
                      placeholder="Enter 10 digit mobile number"
                      value={senderMobile}
                      onChange={(e) => setSenderMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                      className="text-base sm:text-lg h-10 sm:h-12"
                    />
                    {senderMobile.length > 0 && senderMobile.length < 10 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        {10 - senderMobile.length} more digits needed
                      </p>
                    )}
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={senderMobile.length !== 10}
                    onClick={handleVerifySender}
                  >
                    <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                    Verify Sender
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Enter the mobile number of the person sending money. If not registered,
                      they will be auto-registered with minimum KYC.
                    </p>
                  </div>
                </div>
              )}

              {/* Step: Beneficiary Selection */}
              {step === "beneficiary" && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("sender");
                      setSender(null);
                    }}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Change sender
                  </button>

                  {/* Sender Info Card */}
                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-full flex items-center justify-center">
                        <User className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium text-sm sm:text-base">{sender?.name}</p>
                        <p className="text-xs sm:text-sm text-muted-foreground">{sender?.mobile}</p>
                      </div>
                    </div>
                    <Badge variant={sender?.kycStatus === "full" ? "success" : "warning"} className="text-[10px] sm:text-xs">
                      {sender?.kycStatus === "full" ? "Full KYC" : "Min KYC"}
                    </Badge>
                  </div>

                  {/* Search & Add */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="Search beneficiary..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-9 sm:h-10 text-sm"
                      />
                    </div>
                    <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={() => setShowAddBeneficiary(true)}>
                      <Plus className="w-4 h-4 sm:mr-2" />
                      <span className="hidden sm:inline">Add New</span>
                    </Button>
                  </div>

                  {/* Beneficiary List */}
                  <div className="space-y-2 max-h-52 sm:max-h-64 overflow-y-auto">
                    {filteredBeneficiaries.length === 0 ? (
                      <div className="text-center py-6 sm:py-8 text-muted-foreground">
                        <Building2 className="w-10 h-10 sm:w-12 sm:h-12 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">No beneficiaries found</p>
                        <Button
                          variant="link"
                          className="text-accent text-sm"
                          onClick={() => setShowAddBeneficiary(true)}
                        >
                          Add a new beneficiary
                        </Button>
                      </div>
                    ) : (
                      filteredBeneficiaries.map((bene) => (
                        <button
                          key={bene.id}
                          onClick={() => handleSelectBeneficiary(bene)}
                          className="w-full p-3 sm:p-4 rounded-xl border border-border hover:border-accent hover:bg-accent/5 transition-all text-left flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-muted rounded-full flex items-center justify-center flex-shrink-0">
                              <User className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                            </div>
                            <div className="min-w-0">
                              <p className="font-medium text-sm sm:text-base truncate">{bene.name}</p>
                              <p className="text-xs sm:text-sm text-muted-foreground truncate">
                                {bene.bankName} • ****{bene.accountNumber.slice(-4)}
                              </p>
                            </div>
                          </div>
                          {bene.verified && (
                            <Badge variant="success" className="text-[10px] sm:text-xs flex-shrink-0 ml-2">Verified</Badge>
                          )}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}

              {/* Step: Amount Entry */}
              {step === "amount" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("beneficiary");
                      setSelectedBeneficiary(null);
                    }}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Change beneficiary
                  </button>

                  {/* Beneficiary Card */}
                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 flex items-center gap-2 sm:gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-accent/10 rounded-full flex items-center justify-center">
                      <Building2 className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-sm sm:text-base truncate">{selectedBeneficiary?.name}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground truncate">
                        {selectedBeneficiary?.bankName} • ****{selectedBeneficiary?.accountNumber.slice(-4)}
                      </p>
                    </div>
                  </div>

                  {/* Transfer Mode */}
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">Transfer Mode</Label>
                    <div className="grid grid-cols-2 gap-2">
                      {(["IMPS", "NEFT"] as TransferMode[]).map((mode) => (
                        <button
                          key={mode}
                          onClick={() => setTransferMode(mode)}
                          className={cn(
                            "p-2.5 sm:p-3 rounded-lg sm:rounded-xl border text-center transition-all",
                            transferMode === mode
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <p className="font-medium text-sm sm:text-base">{mode}</p>
                          <p className="text-[10px] sm:text-xs text-muted-foreground">
                            {mode === "IMPS" ? "Instant (24x7)" : "Within 2 hours"}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Amount Selection */}
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">Transfer Amount</Label>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {quickAmounts.map((amount) => (
                        <button
                          key={amount}
                          onClick={() => {
                            setSelectedAmount(amount);
                            setCustomAmount("");
                          }}
                          className={cn("amount-chip text-xs sm:text-sm", selectedAmount === amount && "active")}
                          disabled={amount > remainingLimit}
                        >
                          ₹{amount.toLocaleString()}
                        </button>
                      ))}
                    </div>

                    <div className="relative mt-2 sm:mt-3">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">₹</span>
                      <Input
                        type="number"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={(e) => {
                          setCustomAmount(e.target.value);
                          setSelectedAmount(null);
                        }}
                        className="pl-8 h-10 sm:h-12 text-sm sm:text-base"
                      />
                    </div>
                    <p className="text-[10px] sm:text-xs text-muted-foreground">
                      Remaining daily limit: ₹{remainingLimit.toLocaleString()}
                    </p>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    disabled={finalAmount < 100 || finalAmount > remainingLimit}
                    onClick={handleProceedToConfirm}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {/* Step: Confirmation */}
              {step === "confirm" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("amount")}
                    className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-border">
                      <div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Sending</p>
                        <p className="text-xl sm:text-2xl font-bold">₹{finalAmount.toLocaleString()}</p>
                      </div>
                      <Badge variant="secondary" className="text-[10px] sm:text-xs">{transferMode}</Badge>
                    </div>

                    <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">From (Sender)</span>
                        <span className="font-medium">{sender?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">To (Beneficiary)</span>
                        <span className="font-medium">{selectedBeneficiary?.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Account Number</span>
                        <span className="font-mono text-[10px] sm:text-sm">{selectedBeneficiary?.accountNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">IFSC Code</span>
                        <span className="font-mono">{selectedBeneficiary?.ifsc}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bank</span>
                        <span className="text-right max-w-[120px] sm:max-w-none truncate">{selectedBeneficiary?.bankName}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Confirm & Transfer ₹{finalAmount.toLocaleString()}
                  </Button>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Transfer Summary</h3>

                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Sender</span>
                    <span className="font-medium">{sender?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Beneficiary</span>
                    <span className="font-medium">{selectedBeneficiary?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Bank</span>
                    <span className="font-medium text-right max-w-[120px] truncate">
                      {selectedBeneficiary?.bankName || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Mode</span>
                    <Badge variant="secondary">{transferMode}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-medium">
                      {finalAmount > 0 ? `₹${finalAmount.toLocaleString()}` : "—"}
                    </span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Service Charge</span>
                    <span className="font-medium">
                      {finalAmount > 0 ? `₹${getCommission()}` : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Commission</span>
                    <span className="text-success font-medium">
                      {finalAmount > 0 ? `+₹${getCommission().toFixed(2)}` : "—"}
                    </span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Debit</span>
                    <span>{finalAmount > 0 ? `₹${(finalAmount + getCommission()).toLocaleString()}` : "—"}</span>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-lg sm:rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                {sender && (
                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-accent/10 rounded-lg sm:rounded-xl text-[10px] sm:text-xs">
                    <div className="flex justify-between mb-1">
                      <span className="text-muted-foreground">Daily Limit</span>
                      <span className="font-medium">₹{sender.dailyLimit.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Remaining</span>
                      <span className="font-medium text-accent">₹{remainingLimit.toLocaleString()}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Add Beneficiary Dialog */}
        <Dialog open={showAddBeneficiary} onOpenChange={setShowAddBeneficiary}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Beneficiary</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="beneName">Beneficiary Name</Label>
                <Input
                  id="beneName"
                  placeholder="Enter full name as per bank"
                  value={newBeneName}
                  onChange={(e) => setNewBeneName(e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label>Select Bank</Label>
                <Select value={newBeneBank} onValueChange={setNewBeneBank}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select bank" />
                  </SelectTrigger>
                  <SelectContent>
                    {banks.map((bank) => (
                      <SelectItem key={bank.id} value={bank.id}>
                        {bank.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="beneAccount">Account Number</Label>
                <Input
                  id="beneAccount"
                  placeholder="Enter account number"
                  value={newBeneAccount}
                  onChange={(e) => setNewBeneAccount(e.target.value.replace(/\D/g, ""))}
                  className="font-mono"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="beneConfirmAccount">Confirm Account Number</Label>
                <Input
                  id="beneConfirmAccount"
                  placeholder="Re-enter account number"
                  value={newBeneConfirmAccount}
                  onChange={(e) => setNewBeneConfirmAccount(e.target.value.replace(/\D/g, ""))}
                  className="font-mono"
                />
                {newBeneConfirmAccount && newBeneAccount !== newBeneConfirmAccount && (
                  <p className="text-sm text-destructive">Account numbers don't match</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="beneIfsc">IFSC Code</Label>
                <Input
                  id="beneIfsc"
                  placeholder="Enter IFSC code"
                  value={newBeneIfsc}
                  onChange={(e) => setNewBeneIfsc(e.target.value.toUpperCase().slice(0, 11))}
                  className="font-mono uppercase"
                />
              </div>

              <Button
                className="w-full bg-accent hover:bg-accent/90"
                disabled={
                  !newBeneName ||
                  !newBeneBank ||
                  !newBeneAccount ||
                  newBeneAccount !== newBeneConfirmAccount ||
                  newBeneIfsc.length !== 11
                }
                onClick={handleAddBeneficiary}
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Beneficiary
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}

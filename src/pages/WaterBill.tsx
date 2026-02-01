import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  Droplets,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const states = [
  { id: "mh", name: "Maharashtra" },
  { id: "dl", name: "Delhi" },
  { id: "ka", name: "Karnataka" },
  { id: "tn", name: "Tamil Nadu" },
  { id: "gj", name: "Gujarat" },
  { id: "up", name: "Uttar Pradesh" },
];

const boards: Record<string, { id: string; name: string }[]> = {
  mh: [
    { id: "mcgm", name: "MCGM Mumbai" },
    { id: "pcmc", name: "PCMC Pune" },
    { id: "nmc", name: "NMC Nagpur" },
  ],
  dl: [
    { id: "djb", name: "Delhi Jal Board" },
    { id: "ndmc-water", name: "NDMC Water" },
  ],
  ka: [
    { id: "bwssb", name: "BWSSB Bangalore" },
    { id: "kuwsdb", name: "KUWSDB" },
  ],
  tn: [
    { id: "cmwssb", name: "Chennai Metro Water" },
    { id: "twad", name: "TWAD Board" },
  ],
  gj: [
    { id: "amc-water", name: "AMC Ahmedabad" },
    { id: "smc-water", name: "SMC Surat" },
  ],
  up: [
    { id: "jal-nigam", name: "UP Jal Nigam" },
    { id: "lda", name: "LDA Lucknow" },
  ],
};

interface BillDetails {
  consumerName: string;
  billNumber: string;
  billDate: string;
  dueDate: string;
  billAmount: number;
  consumption: string;
  address: string;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";

export default function WaterBill() {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedBoard, setSelectedBoard] = useState<string>("");
  const [consumerNumber, setConsumerNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);

  const availableBoards = selectedState ? boards[selectedState] || [] : [];
  const selectedBoardDetails = availableBoards.find((b) => b.id === selectedBoard);

  const isFormValid = () => {
    return selectedState && selectedBoard && consumerNumber.length >= 8;
  };

  const handleFetchBill = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setBillDetails({
          consumerName: "Prakash Mehta",
          billNumber: `WB${Date.now().toString().slice(-8)}`,
          billDate: "01 Jan 2025",
          dueDate: "20 Jan 2025",
          billAmount: 850,
          consumption: "15,000 Litres",
          address: "Flat 402, Green Valley Apartments",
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
    setSelectedState("");
    setSelectedBoard("");
    setConsumerNumber("");
    setStep("input");
    setBillDetails(null);
  };

  const commission = billDetails ? billDetails.billAmount * 0.002 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">Water Bill</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Bill Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">
              ₹{billDetails?.billAmount} paid for {billDetails?.consumerName}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Bill Number</span>
                <span className="font-mono font-medium">{billDetails?.billNumber}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹44,380</span>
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
            <p className="text-muted-foreground">Connecting to {selectedBoardDetails?.name}...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Bill Details</h2>
            <p className="text-muted-foreground">Getting bill from {selectedBoardDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Droplets className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">Water Bill</h1>
                  <p className="text-sm text-muted-foreground">Pay your municipal water bill</p>
                </div>
              </div>

              {step === "confirm" && billDetails ? (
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
                        <p className="text-sm text-muted-foreground">Consumer Name</p>
                        <p className="font-semibold text-lg">{billDetails.consumerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Consumer No.</p>
                        <p className="font-mono font-medium">{consumerNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Bill Number</p>
                        <p className="font-medium">{billDetails.billNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Bill Date</p>
                        <p className="font-medium">{billDetails.billDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Consumption</p>
                        <p className="font-medium">{billDetails.consumption}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Address</p>
                        <p className="font-medium text-xs">{billDetails.address}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <div className="flex items-center gap-2 text-sm text-warning">
                        <Calendar className="w-4 h-4" />
                        Due: {billDetails.dueDate}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Bill Amount</p>
                        <p className="text-2xl font-bold text-foreground">₹{billDetails.billAmount}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    onClick={handleConfirm}
                  >
                    Pay ₹{billDetails.billAmount}
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Select State</Label>
                    <Select value={selectedState} onValueChange={(value) => {
                      setSelectedState(value);
                      setSelectedBoard("");
                    }}>
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state.id} value={state.id}>
                            {state.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Select Water Board</Label>
                    <Select
                      value={selectedBoard}
                      onValueChange={setSelectedBoard}
                      disabled={!selectedState}
                    >
                      <SelectTrigger className="h-12">
                        <SelectValue placeholder={selectedState ? "Select water board" : "Select state first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {availableBoards.map((board) => (
                          <SelectItem key={board.id} value={board.id}>
                            {board.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="consumer">Consumer Number</Label>
                    <Input
                      id="consumer"
                      type="text"
                      placeholder="Enter your consumer number"
                      value={consumerNumber}
                      onChange={(e) => setConsumerNumber(e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16))}
                      className="text-lg h-12 font-mono"
                    />
                    {consumerNumber.length > 0 && consumerNumber.length < 8 && (
                      <p className="text-sm text-muted-foreground">
                        Enter at least 8 characters
                      </p>
                    )}
                  </div>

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
                      Consumer number can be found on your water bill or property tax receipt.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Bill Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">State</span>
                    <span className="font-medium">
                      {states.find((s) => s.id === selectedState)?.name || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Water Board</span>
                    <span className="font-medium text-right max-w-[140px] truncate">
                      {selectedBoardDetails?.name || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consumer No.</span>
                    <span className="font-mono font-medium">{consumerNumber || "—"}</span>
                  </div>

                  {billDetails && (
                    <>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Consumer Name</span>
                        <span className="font-medium">{billDetails.consumerName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Bill Amount</span>
                        <span className="font-medium">₹{billDetails.billAmount}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.2%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{billDetails.billAmount}</span>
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

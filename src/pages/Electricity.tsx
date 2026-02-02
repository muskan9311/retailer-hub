import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  Zap,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  Calendar,
  AlertCircle,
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
  { id: "up", name: "Uttar Pradesh" },
  { id: "ka", name: "Karnataka" },
  { id: "tn", name: "Tamil Nadu" },
  { id: "gj", name: "Gujarat" },
  { id: "rj", name: "Rajasthan" },
  { id: "mp", name: "Madhya Pradesh" },
];

const discoms: Record<string, { id: string; name: string }[]> = {
  mh: [
    { id: "msedcl", name: "MSEDCL (Maharashtra)" },
    { id: "best", name: "BEST Mumbai" },
    { id: "tata-mumbai", name: "Tata Power Mumbai" },
    { id: "adani-mumbai", name: "Adani Electricity Mumbai" },
  ],
  dl: [
    { id: "bses-rajdhani", name: "BSES Rajdhani" },
    { id: "bses-yamuna", name: "BSES Yamuna" },
    { id: "tata-delhi", name: "Tata Power Delhi" },
    { id: "ndmc", name: "NDMC" },
  ],
  up: [
    { id: "uppcl", name: "UPPCL" },
    { id: "pvvnl", name: "PVVNL (Meerut)" },
    { id: "dvvnl", name: "DVVNL (Agra)" },
    { id: "mvvnl", name: "MVVNL (Lucknow)" },
  ],
  ka: [
    { id: "bescom", name: "BESCOM (Bangalore)" },
    { id: "mescom", name: "MESCOM (Mangalore)" },
    { id: "hescom", name: "HESCOM (Hubli)" },
    { id: "gescom", name: "GESCOM (Gulbarga)" },
  ],
  tn: [
    { id: "tangedco", name: "TANGEDCO" },
  ],
  gj: [
    { id: "dgvcl", name: "DGVCL" },
    { id: "mgvcl", name: "MGVCL" },
    { id: "pgvcl", name: "PGVCL" },
    { id: "ugvcl", name: "UGVCL" },
  ],
  rj: [
    { id: "jvvnl", name: "JVVNL (Jaipur)" },
    { id: "avvnl", name: "AVVNL (Ajmer)" },
    { id: "jdvvnl", name: "JdVVNL (Jodhpur)" },
  ],
  mp: [
    { id: "mpmkvvcl", name: "MP Madhya Kshetra (Bhopal)" },
    { id: "mppkvvcl", name: "MP Poorv Kshetra (Jabalpur)" },
    { id: "mppaschim", name: "MP Paschim Kshetra (Indore)" },
  ],
};

interface BillDetails {
  consumerName: string;
  billNumber: string;
  billDate: string;
  dueDate: string;
  billAmount: number;
  lastReading: string;
  currentReading: string;
  unitsConsumed: number;
}

type Step = "input" | "fetching" | "confirm" | "processing" | "success";

export default function Electricity() {
  const [selectedState, setSelectedState] = useState<string>("");
  const [selectedDiscom, setSelectedDiscom] = useState<string>("");
  const [consumerNumber, setConsumerNumber] = useState("");
  const [step, setStep] = useState<Step>("input");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);

  const availableDiscoms = selectedState ? discoms[selectedState] || [] : [];
  const selectedDiscomDetails = availableDiscoms.find((d) => d.id === selectedDiscom);

  const isFormValid = () => {
    return selectedState && selectedDiscom && consumerNumber.length >= 8;
  };

  const handleFetchBill = () => {
    if (isFormValid()) {
      setStep("fetching");
      // Simulate bill fetch
      setTimeout(() => {
        setBillDetails({
          consumerName: "Ramesh Kumar",
          billNumber: `${selectedDiscom.toUpperCase()}${Date.now().toString().slice(-8)}`,
          billDate: "15 Jan 2025",
          dueDate: "05 Feb 2025",
          billAmount: 2450,
          lastReading: "45230",
          currentReading: "45480",
          unitsConsumed: 250,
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
    setSelectedDiscom("");
    setConsumerNumber("");
    setStep("input");
    setBillDetails(null);
  };

  const commission = billDetails ? billDetails.billAmount * 0.003 : 0;

  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Electricity Bill</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Bill Payment Successful!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              ₹{billDetails?.billAmount.toLocaleString()} paid for {billDetails?.consumerName}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-mono font-medium">TXN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Bill Number</span>
                <span className="font-mono font-medium text-[10px] sm:text-sm">{billDetails?.billNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Consumer No.</span>
                <span className="font-medium">{consumerNumber}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">New Wallet Balance</span>
                <span className="font-medium">₹42,780</span>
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
            <p className="text-sm sm:text-base text-muted-foreground">Please wait while we process your bill payment...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Fetching Bill Details</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to {selectedDiscomDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Electricity Bill</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Pay your electricity bill instantly</p>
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
                    <div className="flex items-center justify-between pb-2 sm:pb-3 border-b border-border">
                      <div>
                        <p className="text-xs sm:text-sm text-muted-foreground">Consumer Name</p>
                        <p className="font-semibold text-base sm:text-lg">{billDetails.consumerName}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs sm:text-sm text-muted-foreground">Consumer No.</p>
                        <p className="font-mono font-medium text-xs sm:text-sm">{consumerNumber}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2 sm:gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-muted-foreground">Bill Number</p>
                        <p className="font-medium truncate">{billDetails.billNumber}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Bill Date</p>
                        <p className="font-medium">{billDetails.billDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Due Date</p>
                        <p className="font-medium text-warning">{billDetails.dueDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Units Consumed</p>
                        <p className="font-medium">{billDetails.unitsConsumed} kWh</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2 sm:pt-3 border-t border-border">
                      <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-sm text-muted-foreground">
                        <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                        <span className="hidden sm:inline">Reading:</span> {billDetails.lastReading} → {billDetails.currentReading}
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] sm:text-sm text-muted-foreground">Bill Amount</p>
                        <p className="text-xl sm:text-2xl font-bold text-foreground">₹{billDetails.billAmount.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Pay ₹{billDetails.billAmount.toLocaleString()}
                  </Button>
                </div>
              ) : (
                <div className="space-y-4 sm:space-y-6">
                  {/* State Selection */}
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">Select State</Label>
                    <Select value={selectedState} onValueChange={(value) => {
                      setSelectedState(value);
                      setSelectedDiscom("");
                    }}>
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder="Select your state" />
                      </SelectTrigger>
                      <SelectContent>
                        {states.map((state) => (
                          <SelectItem key={state.id} value={state.id} className="text-sm">
                            {state.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Discom Selection */}
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">Select Electricity Board</Label>
                    <Select
                      value={selectedDiscom}
                      onValueChange={setSelectedDiscom}
                      disabled={!selectedState}
                    >
                      <SelectTrigger className="h-10 sm:h-12 text-sm">
                        <SelectValue placeholder={selectedState ? "Select electricity board" : "Select state first"} />
                      </SelectTrigger>
                      <SelectContent>
                        {availableDiscoms.map((discom) => (
                          <SelectItem key={discom.id} value={discom.id} className="text-sm">
                            {discom.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Consumer Number Input */}
                  <div className="space-y-2">
                    <Label htmlFor="consumer" className="text-xs sm:text-sm">Consumer Number / Account ID</Label>
                    <Input
                      id="consumer"
                      type="text"
                      placeholder="Enter your consumer number"
                      value={consumerNumber}
                      onChange={(e) => setConsumerNumber(e.target.value.replace(/[^a-zA-Z0-9]/g, "").slice(0, 16))}
                      className="text-base sm:text-lg h-10 sm:h-12 font-mono"
                    />
                    {consumerNumber.length > 0 && consumerNumber.length < 8 && (
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        Enter at least 8 characters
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
                    Fetch Bill Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Consumer number can be found on your electricity bill. It may also be called Account ID,
                      Service Number, or K Number depending on your electricity board.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-3 sm:mb-4 text-sm sm:text-base">Bill Summary</h3>

                <div className="space-y-2 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">State</span>
                    <span className="font-medium">
                      {states.find((s) => s.id === selectedState)?.name || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Electricity Board</span>
                    <span className="font-medium text-right max-w-[150px] truncate">
                      {selectedDiscomDetails?.name || "—"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consumer No.</span>
                    <span className="font-medium font-mono">{consumerNumber || "—"}</span>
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
                        <span className="font-medium">₹{billDetails.billAmount.toLocaleString()}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.3%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total Debit</span>
                        <span>₹{billDetails.billAmount.toLocaleString()}</span>
                      </div>
                    </>
                  )}
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-lg sm:rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                {billDetails && (
                  <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-warning/10 rounded-lg sm:rounded-xl text-[10px] sm:text-xs flex items-start gap-2">
                    <AlertCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-warning" />
                    <p className="text-warning-foreground">
                      Due date: <span className="font-semibold">{billDetails.dueDate}</span>.
                      Late payment may incur additional charges.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

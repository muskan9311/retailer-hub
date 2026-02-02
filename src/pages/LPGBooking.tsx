import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Flame,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  User,
  MapPin,
  Calendar,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const providers = [
  { id: "indane", name: "Indane Gas", color: "bg-[#FF6B00]", textColor: "text-white", initial: "IN" },
  { id: "hp", name: "HP Gas", color: "bg-[#00A651]", textColor: "text-white", initial: "HP" },
  { id: "bharat", name: "Bharat Gas", color: "bg-[#E31E24]", textColor: "text-white", initial: "BG" },
];

const cylinderTypes = [
  { id: "domestic", name: "Domestic (14.2 kg)", price: 903 },
  { id: "commercial", name: "Commercial (19 kg)", price: 1850 },
  { id: "small", name: "Small (5 kg)", price: 350 },
];

interface CustomerDetails {
  name: string;
  consumerId: string;
  address: string;
  lastBooking: string;
  cylinderType: string;
  status: "eligible" | "not_eligible";
}

type Step = "input" | "fetching" | "booking" | "confirm" | "processing" | "success";

export default function LPGBooking() {
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [consumerId, setConsumerId] = useState("");
  const [selectedCylinder, setSelectedCylinder] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("input");
  const [customerDetails, setCustomerDetails] = useState<CustomerDetails | null>(null);

  const selectedProviderDetails = providers.find((p) => p.id === selectedProvider);
  const selectedCylinderDetails = cylinderTypes.find((c) => c.id === selectedCylinder);

  const isFormValid = () => {
    return selectedProvider && consumerId.length >= 10;
  };

  const handleFetchDetails = () => {
    if (isFormValid()) {
      setStep("fetching");
      setTimeout(() => {
        setCustomerDetails({
          name: "Ramesh Kumar",
          consumerId: consumerId,
          address: "123, MG Road, Sector 15, Noida, UP - 201301",
          lastBooking: "15 Dec 2024",
          cylinderType: "Domestic (14.2 kg)",
          status: "eligible",
        });
        setStep("booking");
      }, 1500);
    }
  };

  const handleProceed = () => {
    if (selectedCylinder) {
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
    setSelectedProvider(null);
    setConsumerId("");
    setSelectedCylinder(null);
    setStep("input");
    setCustomerDetails(null);
  };

  const commission = selectedCylinderDetails ? selectedCylinderDetails.price * 0.005 : 0;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-foreground">LPG Gas Booking</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10 text-success" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Booking Successful!</h2>
            <p className="text-muted-foreground mb-6">
              LPG cylinder booked for {customerDetails?.name}
            </p>

            <div className="bg-muted/50 rounded-xl p-4 mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Booking ID</span>
                <span className="font-mono font-medium">LPG{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Provider</span>
                <span className="font-medium">{selectedProviderDetails?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Cylinder</span>
                <span className="font-medium">{selectedCylinderDetails?.name}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Amount</span>
                <span className="font-bold">₹{selectedCylinderDetails?.price}</span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Expected Delivery</span>
                <span className="font-medium">3-5 days</span>
              </div>
            </div>

            <div className="flex justify-center gap-3">
              <Button variant="outline" onClick={handleReset}>
                New Booking
              </Button>
              <Button className="bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Processing Booking</h2>
            <p className="text-muted-foreground">Confirming your LPG cylinder booking...</p>
          </div>
        ) : step === "fetching" ? (
          <div className="bg-card rounded-2xl border border-border p-8 text-center animate-fade-in">
            <Loader2 className="w-16 h-16 text-accent mx-auto mb-6 animate-spin" />
            <h2 className="text-xl font-bold text-foreground mb-2">Fetching Details</h2>
            <p className="text-muted-foreground">Verifying consumer ID with {selectedProviderDetails?.name}...</p>
          </div>
        ) : (
          <div className="grid lg:grid-cols-5 gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-2xl border border-border p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Flame className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-foreground">LPG Gas Booking</h1>
                  <p className="text-sm text-muted-foreground">Book LPG cylinder refill</p>
                </div>
              </div>

              {step === "confirm" ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("booking")}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to edit
                  </button>

                  <div className="bg-muted/50 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Customer Name</span>
                      <span className="font-medium">{customerDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Consumer ID</span>
                      <span className="font-mono font-medium">{consumerId}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Provider</span>
                      <span className="font-medium">{selectedProviderDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Cylinder</span>
                      <span className="font-medium">{selectedCylinderDetails?.name}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Amount</span>
                      <span className="font-bold text-lg">₹{selectedCylinderDetails?.price}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    onClick={handleConfirm}
                  >
                    Confirm & Pay ₹{selectedCylinderDetails?.price}
                  </Button>
                </div>
              ) : step === "booking" ? (
                <div className="space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("input");
                      setCustomerDetails(null);
                    }}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Change consumer
                  </button>

                  {/* Customer Details Card */}
                  <div className="bg-muted/50 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                          <User className="w-6 h-6 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold">{customerDetails?.name}</p>
                          <p className="text-sm text-muted-foreground font-mono">{customerDetails?.consumerId}</p>
                        </div>
                      </div>
                      <Badge variant={customerDetails?.status === "eligible" ? "success" : "destructive"}>
                        {customerDetails?.status === "eligible" ? "Eligible" : "Not Eligible"}
                      </Badge>
                    </div>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-start gap-2">
                        <MapPin className="w-4 h-4 text-muted-foreground mt-0.5" />
                        <p className="text-muted-foreground">{customerDetails?.address}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <p className="text-muted-foreground">Last booking: {customerDetails?.lastBooking}</p>
                      </div>
                    </div>
                  </div>

                  {/* Cylinder Selection */}
                  <div className="space-y-2">
                    <Label>Select Cylinder Type</Label>
                    <div className="space-y-2">
                      {cylinderTypes.map((cylinder) => (
                        <button
                          key={cylinder.id}
                          onClick={() => setSelectedCylinder(cylinder.id)}
                          className={cn(
                            "w-full flex items-center justify-between p-4 rounded-xl border transition-all text-left",
                            selectedCylinder === cylinder.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <span className="font-medium">{cylinder.name}</span>
                          <span className="font-bold text-lg">₹{cylinder.price}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={!selectedCylinder}
                    onClick={handleProceed}
                  >
                    Proceed to Pay
                  </Button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Provider Selection */}
                  <div className="space-y-2">
                    <Label>Select Gas Provider</Label>
                    <div className="grid grid-cols-3 gap-3">
                      {providers.map((provider) => (
                        <button
                          key={provider.id}
                          onClick={() => setSelectedProvider(provider.id)}
                          className={cn(
                            "p-4 rounded-xl border text-center transition-all",
                            selectedProvider === provider.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className={cn(
                            "w-12 h-12 rounded-lg flex items-center justify-center mx-auto font-bold text-sm",
                            provider.color,
                            provider.textColor
                          )}>
                            {provider.initial}
                          </div>
                          <p className="text-sm font-medium mt-2">{provider.name}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Consumer ID Input */}
                  <div className="space-y-2">
                    <Label htmlFor="consumerId">Consumer ID / LPG ID</Label>
                    <Input
                      id="consumerId"
                      type="text"
                      placeholder="Enter your 17-digit LPG consumer ID"
                      value={consumerId}
                      onChange={(e) => setConsumerId(e.target.value.replace(/\D/g, "").slice(0, 17))}
                      className="text-lg h-12 font-mono"
                    />
                    {consumerId.length > 0 && consumerId.length < 10 && (
                      <p className="text-sm text-muted-foreground">
                        Enter at least 10 digits
                      </p>
                    )}
                  </div>

                  {/* Fetch Details Button */}
                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-12 text-lg"
                    disabled={!isFormValid()}
                    onClick={handleFetchDetails}
                  >
                    <Search className="w-5 h-5 mr-2" />
                    Fetch Details
                  </Button>

                  <div className="p-3 bg-muted/50 rounded-xl text-xs text-muted-foreground flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      Your LPG Consumer ID (17 digits) can be found on your gas bill, passbook, or the sticker on your cylinder.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-2xl border border-border p-6 sticky top-24">
                <h3 className="font-semibold text-foreground mb-4">Booking Summary</h3>

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Provider</span>
                    <span className="font-medium">{selectedProviderDetails?.name || "—"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Consumer ID</span>
                    <span className="font-mono font-medium">{consumerId || "—"}</span>
                  </div>
                  {customerDetails && (
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Customer</span>
                      <span className="font-medium">{customerDetails.name}</span>
                    </div>
                  )}
                  {selectedCylinderDetails && (
                    <>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Cylinder</span>
                        <span className="font-medium">{selectedCylinderDetails.name}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount</span>
                        <span className="font-medium">₹{selectedCylinderDetails.price}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Commission (0.5%)</span>
                        <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                      </div>
                      <hr className="border-border" />
                      <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>₹{selectedCylinderDetails.price}</span>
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

import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Fingerprint,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  AlertCircle,
  Printer,
  Edit,
  RefreshCw,
  MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const serviceTypes = [
  { id: "print", name: "Aadhaar Print", icon: Printer, description: "Print PVC Aadhaar card", fee: 50 },
  { id: "update", name: "Aadhaar Update", icon: Edit, description: "Update name, address, DOB", fee: 50 },
  { id: "mobile", name: "Mobile Update", icon: RefreshCw, description: "Link/update mobile number", fee: 50 },
  { id: "address", name: "Address Update", icon: MapPin, description: "Update address only", fee: 50 },
];

type Step = "type" | "verify" | "details" | "confirm" | "processing" | "success";
type ServiceType = "print" | "update" | "mobile" | "address";

export default function AadhaarServices() {
  const [selectedService, setSelectedService] = useState<ServiceType>("print");
  const [step, setStep] = useState<Step>("type");
  const [aadhaarNumber, setAadhaarNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [customerName, setCustomerName] = useState("");

  // Update fields
  const [newName, setNewName] = useState("");
  const [newAddress, setNewAddress] = useState("");
  const [newMobile, setNewMobile] = useState("");

  const selectedServiceDetails = serviceTypes.find((s) => s.id === selectedService);

  const formatAadhaar = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 12);
    const parts = [];
    for (let i = 0; i < digits.length; i += 4) {
      parts.push(digits.slice(i, i + 4));
    }
    return parts.join(" ");
  };

  const handleSendOtp = () => {
    if (aadhaarNumber.replace(/\s/g, "").length === 12) {
      setOtpSent(true);
      // Simulate OTP sent
    }
  };

  const handleVerifyOtp = () => {
    if (otp.length === 6) {
      setOtpVerified(true);
      setCustomerName("Rajesh Kumar Verma");
      setStep("details");
    }
  };

  const handleProceedToConfirm = () => {
    if (selectedService === "print" ||
        (selectedService === "update" && (newName || newAddress)) ||
        (selectedService === "mobile" && newMobile.length === 10) ||
        (selectedService === "address" && newAddress)) {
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
    setSelectedService("print");
    setStep("type");
    setAadhaarNumber("");
    setOtp("");
    setOtpSent(false);
    setOtpVerified(false);
    setCustomerName("");
    setNewName("");
    setNewAddress("");
    setNewMobile("");
  };

  const fee = selectedServiceDetails?.fee || 0;
  const commission = fee * 0.2;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Aadhaar Services</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">
              {selectedService === "print" ? "Print Request Submitted!" : "Update Request Submitted!"}
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              {selectedServiceDetails?.name} for Aadhaar ****{aadhaarNumber.replace(/\s/g, "").slice(-4)}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Service Request ID</span>
                <span className="font-mono font-bold text-[10px] sm:text-sm">SRN{Date.now().toString().slice(-10)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground flex-shrink-0">URN Number</span>
                <span className="font-mono font-medium text-[10px] sm:text-sm truncate ml-2">{Math.floor(Math.random() * 9000000000000000) + 1000000000000000}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Service</span>
                <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedServiceDetails?.name}</Badge>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Customer</span>
                <span className="font-medium truncate max-w-[50%]">{customerName}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Fee Collected</span>
                <span className="font-medium">₹{fee}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
            </div>

            {selectedService === "print" && (
              <div className="bg-accent/10 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto text-left">
                <p className="text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">PVC Aadhaar Card</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">
                  PVC Aadhaar card will be delivered to registered address within 7-10 working days.
                </p>
              </div>
            )}

            {selectedService !== "print" && (
              <div className="bg-accent/10 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto text-left">
                <p className="text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">Update Timeline</p>
                <p className="text-[10px] sm:text-xs text-muted-foreground">
                  Updates will reflect within 90 days. You can track status using URN on UIDAI website.
                </p>
              </div>
            )}

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Request
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Receipt
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Request</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to UIDAI servers...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <Fingerprint className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">Aadhaar Services</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">Print, update & corrections</p>
                </div>
              </div>

              {step === "type" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Service</Label>
                    <div className="grid grid-cols-2 gap-2 sm:gap-3">
                      {serviceTypes.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => setSelectedService(service.id as ServiceType)}
                          className={cn(
                            "p-3 sm:p-4 rounded-xl border text-left transition-all",
                            selectedService === service.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <service.icon className={cn(
                            "w-5 h-5 sm:w-6 sm:h-6 mb-1.5 sm:mb-2",
                            selectedService === service.id ? "text-accent" : "text-muted-foreground"
                          )} />
                          <p className="font-medium text-xs sm:text-sm">{service.name}</p>
                          <p className="text-[10px] sm:text-xs text-muted-foreground line-clamp-1">{service.description}</p>
                          <p className="text-xs sm:text-sm font-bold mt-1.5 sm:mt-2">₹{service.fee}</p>
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={() => setStep("verify")}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === "verify" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("type")}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                    Back
                  </button>

                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="aadhaar" className="text-xs sm:text-sm">Aadhaar Number</Label>
                    <Input
                      id="aadhaar"
                      type="text"
                      placeholder="XXXX XXXX XXXX"
                      value={formatAadhaar(aadhaarNumber)}
                      onChange={(e) => setAadhaarNumber(e.target.value.replace(/\D/g, "").slice(0, 12))}
                      className="text-sm sm:text-lg h-10 sm:h-12 tracking-widest"
                      disabled={otpSent}
                    />
                  </div>

                  {!otpSent ? (
                    <Button
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-base"
                      disabled={aadhaarNumber.replace(/\s/g, "").length !== 12}
                      onClick={handleSendOtp}
                    >
                      Send OTP
                    </Button>
                  ) : (
                    <div className="space-y-3 sm:space-y-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="otp" className="text-xs sm:text-sm">Enter OTP</Label>
                        <Input
                          id="otp"
                          type="text"
                          placeholder="Enter 6-digit OTP"
                          value={otp}
                          onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                          className="text-sm sm:text-lg h-10 sm:h-12 text-center tracking-[0.5em]"
                        />
                        <p className="text-[10px] sm:text-xs text-muted-foreground">
                          OTP sent to mobile linked with Aadhaar
                        </p>
                      </div>

                      <Button
                        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-base"
                        disabled={otp.length !== 6}
                        onClick={handleVerifyOtp}
                      >
                        Verify OTP
                      </Button>

                      <Button
                        variant="link"
                        className="w-full text-xs sm:text-sm"
                        onClick={() => {
                          setOtpSent(false);
                          setOtp("");
                        }}
                      >
                        Change Aadhaar Number
                      </Button>
                    </div>
                  )}

                  <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-1.5 sm:gap-2">
                    <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                    <p>
                      OTP will be sent to the mobile number registered with your Aadhaar.
                      If mobile is not linked, visit nearest Aadhaar center.
                    </p>
                  </div>
                </div>
              )}

              {step === "details" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => {
                      setStep("verify");
                      setOtpVerified(false);
                      setOtp("");
                    }}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                    Back
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 flex items-center gap-3 sm:gap-4">
                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-success/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm sm:text-base font-semibold truncate">{customerName}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">Aadhaar: ****{aadhaarNumber.replace(/\s/g, "").slice(-4)}</p>
                    </div>
                  </div>

                  {selectedService === "print" && (
                    <div className="p-3 sm:p-4 bg-accent/10 rounded-xl">
                      <p className="text-sm sm:text-base font-medium mb-1.5 sm:mb-2">PVC Aadhaar Card Print</p>
                      <p className="text-xs sm:text-sm text-muted-foreground">
                        A durable PVC Aadhaar card will be printed and dispatched to the registered address.
                      </p>
                    </div>
                  )}

                  {selectedService === "update" && (
                    <div className="space-y-3 sm:space-y-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="newName" className="text-xs sm:text-sm">New Name (Optional)</Label>
                        <Input
                          id="newName"
                          placeholder="Enter new name"
                          value={newName}
                          onChange={(e) => setNewName(e.target.value.toUpperCase())}
                          className="h-10 sm:h-12 text-sm uppercase"
                        />
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="newAddress" className="text-xs sm:text-sm">New Address (Optional)</Label>
                        <Input
                          id="newAddress"
                          placeholder="Enter new address"
                          value={newAddress}
                          onChange={(e) => setNewAddress(e.target.value)}
                          className="h-10 sm:h-12 text-sm"
                        />
                      </div>
                    </div>
                  )}

                  {selectedService === "mobile" && (
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="newMobile" className="text-xs sm:text-sm">New Mobile Number</Label>
                      <Input
                        id="newMobile"
                        placeholder="Enter 10-digit mobile"
                        value={newMobile}
                        onChange={(e) => setNewMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="h-10 sm:h-12 text-sm"
                      />
                    </div>
                  )}

                  {selectedService === "address" && (
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="newAddr" className="text-xs sm:text-sm">New Address</Label>
                      <Input
                        id="newAddr"
                        placeholder="Enter complete new address"
                        value={newAddress}
                        onChange={(e) => setNewAddress(e.target.value)}
                        className="h-10 sm:h-12 text-sm"
                      />
                    </div>
                  )}

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleProceedToConfirm}
                    disabled={
                      (selectedService === "mobile" && newMobile.length !== 10) ||
                      (selectedService === "address" && !newAddress) ||
                      (selectedService === "update" && !newName && !newAddress)
                    }
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === "confirm" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("details")}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                    Back
                  </button>

                  <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-2.5 sm:space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Service</span>
                      <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedServiceDetails?.name}</Badge>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Customer</span>
                      <span className="text-xs sm:text-sm font-medium truncate max-w-[50%]">{customerName}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Aadhaar</span>
                      <span className="text-xs sm:text-sm font-mono">****{aadhaarNumber.replace(/\s/g, "").slice(-4)}</span>
                    </div>
                    {selectedService === "mobile" && (
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-muted-foreground">New Mobile</span>
                        <span className="text-xs sm:text-sm font-medium">{newMobile}</span>
                      </div>
                    )}
                    {(selectedService === "update" || selectedService === "address") && newAddress && (
                      <div className="flex justify-between items-start">
                        <span className="text-xs sm:text-sm text-muted-foreground flex-shrink-0">New Address</span>
                        <span className="text-xs sm:text-sm font-medium text-right max-w-[55%]">{newAddress}</span>
                      </div>
                    )}
                    {selectedService === "update" && newName && (
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-muted-foreground">New Name</span>
                        <span className="text-xs sm:text-sm font-medium truncate max-w-[50%]">{newName}</span>
                      </div>
                    )}
                    <hr className="border-border" />
                    <div className="flex justify-between items-center text-sm sm:text-base font-bold">
                      <span>Service Fee</span>
                      <span>₹{fee}</span>
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleConfirm}
                  >
                    Submit & Pay ₹{fee}
                  </Button>
                </div>
              )}
            </div>

            {/* Summary Section */}
            <div className="lg:col-span-2">
              <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6 lg:sticky lg:top-24">
                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4">Service Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Service</span>
                    <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedServiceDetails?.name}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Aadhaar</span>
                    <span className="font-mono">
                      {aadhaarNumber ? `****${aadhaarNumber.replace(/\s/g, "").slice(-4)}` : "—"}
                    </span>
                  </div>
                  {otpVerified && (
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Customer</span>
                      <span className="font-medium truncate max-w-[50%]">{customerName}</span>
                    </div>
                  )}
                  <hr className="border-border" />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Service Fee</span>
                    <span className="font-medium">₹{fee}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Commission (20%)</span>
                    <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between items-center text-sm sm:text-lg font-bold">
                    <span>Total</span>
                    <span>₹{fee}</span>
                  </div>
                </div>

                <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground">
                  <p>Wallet Balance: <span className="font-semibold text-foreground">₹45,230</span></p>
                </div>

                <div className="mt-3 sm:mt-4 p-2.5 sm:p-3 bg-accent/10 rounded-xl text-[10px] sm:text-xs flex items-start gap-1.5 sm:gap-2">
                  <Fingerprint className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <p>Biometric verification may be required for certain updates at Aadhaar center.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

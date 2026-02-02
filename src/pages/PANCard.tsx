import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  FileText,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  AlertCircle,
  Upload,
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

const serviceTypes = [
  { id: "new", name: "New PAN Card", description: "Apply for fresh PAN", fee: 107 },
  { id: "correction", name: "PAN Correction", description: "Update details in PAN", fee: 107 },
  { id: "reprint", name: "PAN Reprint", description: "Get duplicate PAN card", fee: 50 },
];

const categories = [
  { id: "individual", name: "Individual" },
  { id: "huf", name: "HUF" },
  { id: "company", name: "Company" },
  { id: "firm", name: "Partnership Firm" },
  { id: "trust", name: "Trust" },
];

type Step = "type" | "details" | "documents" | "confirm" | "processing" | "success";
type ServiceType = "new" | "correction" | "reprint";

export default function PANCard() {
  const [selectedService, setSelectedService] = useState<ServiceType>("new");
  const [step, setStep] = useState<Step>("type");
  const [category, setCategory] = useState("");
  const [fullName, setFullName] = useState("");
  const [fatherName, setFatherName] = useState("");
  const [dob, setDob] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [existingPan, setExistingPan] = useState("");

  const selectedServiceDetails = serviceTypes.find((s) => s.id === selectedService);

  const handleProceedToDetails = () => {
    setStep("details");
  };

  const handleProceedToDocuments = () => {
    if (fullName && (selectedService === "new" ? fatherName && dob : existingPan) && mobile) {
      setStep("documents");
    }
  };

  const handleProceedToConfirm = () => {
    setStep("confirm");
  };

  const handleConfirm = () => {
    setStep("processing");
    setTimeout(() => {
      setStep("success");
    }, 2500);
  };

  const handleReset = () => {
    setSelectedService("new");
    setStep("type");
    setCategory("");
    setFullName("");
    setFatherName("");
    setDob("");
    setMobile("");
    setEmail("");
    setExistingPan("");
  };

  const fee = selectedServiceDetails?.fee || 0;
  const commission = fee * 0.15;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">PAN Card</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Application Submitted!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              {selectedService === "new" ? "New PAN" : selectedService === "correction" ? "PAN Correction" : "PAN Reprint"} application submitted for {fullName}
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-sm mx-auto">
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Application ID</span>
                <span className="font-mono font-bold">PAN{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground flex-shrink-0">Acknowledgment No.</span>
                <span className="font-mono font-medium text-[10px] sm:text-sm truncate ml-2">{Math.floor(Math.random() * 9000000000000000) + 1000000000000000}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Service Type</span>
                <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedServiceDetails?.name}</Badge>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Fee Collected</span>
                <span className="font-medium">₹{fee}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-accent/10 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto text-left">
              <p className="text-xs sm:text-sm font-medium mb-1.5 sm:mb-2">What's Next?</p>
              <ul className="text-[10px] sm:text-xs text-muted-foreground space-y-1">
                <li>• Application will be processed within 15-20 working days</li>
                <li>• PAN card will be dispatched to registered address</li>
                <li>• Track status on NSDL/UTIITSL website</li>
              </ul>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Application
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Acknowledgment
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Submitting Application</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to NSDL/UTIITSL servers...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6">
            {/* Form Section */}
            <div className="lg:col-span-3 bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
              <div className="flex items-center gap-3 mb-4 sm:mb-6">
                <div className="p-2 bg-accent/10 rounded-xl">
                  <FileText className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-foreground">PAN Card Services</h1>
                  <p className="text-xs sm:text-sm text-muted-foreground">New PAN, correction & reprint</p>
                </div>
              </div>

              {/* Step Indicator */}
              <div className="flex items-center gap-1 sm:gap-2 mb-4 sm:mb-6">
                {["Service", "Details", "Documents", "Confirm"].map((label, index) => {
                  const steps: Step[] = ["type", "details", "documents", "confirm"];
                  const stepIndex = steps.indexOf(step);
                  const isActive = index <= stepIndex;
                  return (
                    <div key={label} className="flex items-center gap-1 sm:gap-2">
                      <div
                        className={cn(
                          "w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-medium",
                          isActive ? "bg-accent text-accent-foreground" : "bg-muted text-muted-foreground"
                        )}
                      >
                        {index + 1}
                      </div>
                      <span className={cn("text-[10px] sm:text-xs hidden sm:block", isActive ? "text-foreground" : "text-muted-foreground")}>
                        {label}
                      </span>
                      {index < 3 && <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />}
                    </div>
                  );
                })}
              </div>

              {step === "type" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">Select Service</Label>
                    <div className="space-y-2">
                      {serviceTypes.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => setSelectedService(service.id as ServiceType)}
                          className={cn(
                            "w-full p-3 sm:p-4 rounded-xl border text-left transition-all flex items-center justify-between gap-2",
                            selectedService === service.id
                              ? "border-accent bg-accent/5"
                              : "border-border hover:border-accent/50"
                          )}
                        >
                          <div className="min-w-0">
                            <p className="text-sm sm:text-base font-medium">{service.name}</p>
                            <p className="text-xs sm:text-sm text-muted-foreground">{service.description}</p>
                          </div>
                          <span className="text-sm sm:text-base font-bold flex-shrink-0">₹{service.fee}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {selectedService !== "new" && (
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="existingPan" className="text-xs sm:text-sm">Existing PAN Number</Label>
                      <Input
                        id="existingPan"
                        placeholder="Enter your PAN (e.g., ABCDE1234F)"
                        value={existingPan}
                        onChange={(e) => setExistingPan(e.target.value.toUpperCase().slice(0, 10))}
                        className="h-10 sm:h-12 text-sm font-mono uppercase"
                      />
                    </div>
                  )}

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleProceedToDetails}
                    disabled={selectedService !== "new" && existingPan.length !== 10}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === "details" && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <button
                    onClick={() => setStep("type")}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                    Back
                  </button>

                  {selectedService === "new" && (
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label className="text-xs sm:text-sm">Category</Label>
                      <Select value={category} onValueChange={setCategory}>
                        <SelectTrigger className="h-10 sm:h-12 text-sm">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {categories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>{cat.name}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  <div className="space-y-1.5 sm:space-y-2">
                    <Label htmlFor="fullName" className="text-xs sm:text-sm">Full Name (as per Aadhaar)</Label>
                    <Input
                      id="fullName"
                      placeholder="Enter full name"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value.toUpperCase())}
                      className="h-10 sm:h-12 text-sm uppercase"
                    />
                  </div>

                  {selectedService === "new" && (
                    <>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="fatherName" className="text-xs sm:text-sm">Father's Name</Label>
                        <Input
                          id="fatherName"
                          placeholder="Enter father's name"
                          value={fatherName}
                          onChange={(e) => setFatherName(e.target.value.toUpperCase())}
                          className="h-10 sm:h-12 text-sm uppercase"
                        />
                      </div>

                      <div className="space-y-1.5 sm:space-y-2">
                        <Label htmlFor="dob" className="text-xs sm:text-sm">Date of Birth</Label>
                        <Input
                          id="dob"
                          type="date"
                          value={dob}
                          onChange={(e) => setDob(e.target.value)}
                          className="h-10 sm:h-12 text-sm"
                        />
                      </div>
                    </>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="mobile" className="text-xs sm:text-sm">Mobile Number</Label>
                      <Input
                        id="mobile"
                        type="tel"
                        placeholder="10-digit mobile"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                        className="h-10 sm:h-12 text-sm"
                      />
                    </div>
                    <div className="space-y-1.5 sm:space-y-2">
                      <Label htmlFor="email" className="text-xs sm:text-sm">Email (Optional)</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="Email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-10 sm:h-12 text-sm"
                      />
                    </div>
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleProceedToDocuments}
                    disabled={!fullName || (selectedService === "new" ? !fatherName || !dob || !category : false) || mobile.length !== 10}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === "documents" && (
                <div className="space-y-3 sm:space-y-4 animate-fade-in">
                  <button
                    onClick={() => setStep("details")}
                    className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                  >
                    <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                    Back
                  </button>

                  <div className="space-y-3 sm:space-y-4">
                    <Label className="text-xs sm:text-sm">Upload Documents</Label>

                    {["Photo", "Signature", "ID Proof (Aadhaar)", "Address Proof"].map((doc) => (
                      <div key={doc} className="border border-dashed border-border rounded-xl p-3 sm:p-4 text-center hover:border-accent/50 cursor-pointer transition-all">
                        <Upload className="w-6 h-6 sm:w-8 sm:h-8 mx-auto text-muted-foreground mb-1.5 sm:mb-2" />
                        <p className="text-xs sm:text-sm font-medium">{doc}</p>
                        <p className="text-[10px] sm:text-xs text-muted-foreground">Click to upload (JPG, PNG, PDF)</p>
                      </div>
                    ))}
                  </div>

                  <Button
                    className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                    onClick={handleProceedToConfirm}
                  >
                    Continue
                  </Button>
                </div>
              )}

              {step === "confirm" && (
                <div className="space-y-4 sm:space-y-6 animate-fade-in">
                  <button
                    onClick={() => setStep("documents")}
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
                      <span className="text-xs sm:text-sm text-muted-foreground">Applicant Name</span>
                      <span className="text-xs sm:text-sm font-medium truncate max-w-[50%]">{fullName}</span>
                    </div>
                    {selectedService === "new" && (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-xs sm:text-sm text-muted-foreground">Father's Name</span>
                          <span className="text-xs sm:text-sm font-medium truncate max-w-[50%]">{fatherName}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-xs sm:text-sm text-muted-foreground">Date of Birth</span>
                          <span className="text-xs sm:text-sm font-medium">{dob}</span>
                        </div>
                      </>
                    )}
                    {selectedService !== "new" && (
                      <div className="flex justify-between items-center">
                        <span className="text-xs sm:text-sm text-muted-foreground">Existing PAN</span>
                        <span className="text-xs sm:text-sm font-mono font-medium">{existingPan}</span>
                      </div>
                    )}
                    <div className="flex justify-between items-center">
                      <span className="text-xs sm:text-sm text-muted-foreground">Mobile</span>
                      <span className="text-xs sm:text-sm font-medium">{mobile}</span>
                    </div>
                    <hr className="border-border" />
                    <div className="flex justify-between items-center text-sm sm:text-base font-bold">
                      <span>Application Fee</span>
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
                <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4">Application Summary</h3>

                <div className="space-y-2.5 sm:space-y-3 text-xs sm:text-sm">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Service</span>
                    <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedServiceDetails?.name}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Applicant</span>
                    <span className="font-medium truncate max-w-[50%]">{fullName || "—"}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Application Fee</span>
                    <span className="font-medium">₹{fee}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Commission (15%)</span>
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
                  <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0 text-accent" />
                  <p>PAN card will be delivered within 15-20 working days at registered address.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

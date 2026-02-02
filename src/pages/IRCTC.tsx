import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  ChevronRight,
  Train,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
  Clock,
  Users,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const popularStations = [
  { code: "NDLS", name: "New Delhi" },
  { code: "BCT", name: "Mumbai Central" },
  { code: "MAS", name: "Chennai Central" },
  { code: "HWH", name: "Howrah Jn" },
  { code: "BLR", name: "Bangalore" },
  { code: "PUNE", name: "Pune Jn" },
];

const mockTrains = [
  {
    id: "12301",
    name: "Rajdhani Express",
    departure: "16:55",
    arrival: "08:35",
    duration: "15h 40m",
    classes: ["1A", "2A", "3A"],
    availability: { "1A": 4, "2A": 12, "3A": 45 },
    fare: { "1A": 4500, "2A": 2650, "3A": 1850 },
  },
  {
    id: "12951",
    name: "Mumbai Rajdhani",
    departure: "16:25",
    arrival: "08:15",
    duration: "15h 50m",
    classes: ["1A", "2A", "3A"],
    availability: { "1A": 2, "2A": 8, "3A": 32 },
    fare: { "1A": 4350, "2A": 2550, "3A": 1750 },
  },
  {
    id: "22209",
    name: "Duronto Express",
    departure: "23:00",
    arrival: "16:30",
    duration: "17h 30m",
    classes: ["2A", "3A", "SL"],
    availability: { "2A": 15, "3A": 67, "SL": 120 },
    fare: { "2A": 2200, "3A": 1450, "SL": 650 },
  },
];

type Step = "search" | "trains" | "passengers" | "confirm" | "processing" | "success";

interface Passenger {
  name: string;
  age: string;
  gender: string;
}

export default function IRCTC() {
  const [fromStation, setFromStation] = useState("");
  const [toStation, setToStation] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [step, setStep] = useState<Step>("search");
  const [selectedTrain, setSelectedTrain] = useState<typeof mockTrains[0] | null>(null);
  const [selectedClass, setSelectedClass] = useState<string>("");
  const [passengers, setPassengers] = useState<Passenger[]>([{ name: "", age: "", gender: "M" }]);

  const isSearchValid = fromStation && toStation && journeyDate && fromStation !== toStation;

  const handleSearch = () => {
    if (isSearchValid) {
      setStep("trains");
    }
  };

  const handleSelectTrain = (train: typeof mockTrains[0], travelClass: string) => {
    setSelectedTrain(train);
    setSelectedClass(travelClass);
    setStep("passengers");
  };

  const handleProceed = () => {
    const allFilled = passengers.every((p) => p.name && p.age);
    if (allFilled) {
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
    setFromStation("");
    setToStation("");
    setJourneyDate("");
    setStep("search");
    setSelectedTrain(null);
    setSelectedClass("");
    setPassengers([{ name: "", age: "", gender: "M" }]);
  };

  const addPassenger = () => {
    if (passengers.length < 6) {
      setPassengers([...passengers, { name: "", age: "", gender: "M" }]);
    }
  };

  const updatePassenger = (index: number, field: keyof Passenger, value: string) => {
    const updated = [...passengers];
    updated[index][field] = value;
    setPassengers(updated);
  };

  const totalFare = selectedTrain && selectedClass
    ? (selectedTrain.fare as Record<string, number>)[selectedClass] * passengers.length
    : 0;
  const commission = totalFare * 0.01;

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">IRCTC Booking</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              {selectedTrain?.name} • {passengers.length} Passenger(s)
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto text-left">
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2 sm:mb-3">
                <span className="text-muted-foreground">PNR Number</span>
                <span className="font-mono font-bold text-sm sm:text-lg">PNR{Math.floor(Math.random() * 9000000000) + 1000000000}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Train</span>
                <span className="font-medium truncate max-w-[55%] text-right">{selectedTrain?.id} - {selectedTrain?.name}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Route</span>
                <span className="font-medium">{fromStation} → {toStation}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">{journeyDate}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Class</span>
                <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedClass}</Badge>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between items-center text-xs sm:text-sm border-t border-border pt-2 mt-2">
                <span className="text-muted-foreground">Total Paid</span>
                <span className="font-bold">₹{totalFare}</span>
              </div>
            </div>

            <div className="flex justify-center gap-2 sm:gap-3">
              <Button variant="outline" size="sm" className="h-9 sm:h-10 text-xs sm:text-sm" onClick={handleReset}>
                New Booking
              </Button>
              <Button size="sm" className="h-9 sm:h-10 text-xs sm:text-sm bg-accent hover:bg-accent/90">
                Print Ticket
              </Button>
            </div>
          </div>
        ) : step === "processing" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <Loader2 className="w-12 h-12 sm:w-16 sm:h-16 text-accent mx-auto mb-4 sm:mb-6 animate-spin" />
            <h2 className="text-lg sm:text-xl font-bold text-foreground mb-2">Processing Booking</h2>
            <p className="text-sm sm:text-base text-muted-foreground">Connecting to IRCTC servers...</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
              <div className="p-2 bg-accent/10 rounded-xl">
                <Train className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-foreground">IRCTC Train Booking</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Book train tickets instantly</p>
              </div>
            </div>

            {step === "search" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">From Station</Label>
                    <Input
                      placeholder="Enter station code or name"
                      value={fromStation}
                      onChange={(e) => setFromStation(e.target.value.toUpperCase())}
                      className="h-10 sm:h-12 text-sm"
                    />
                    <div className="flex flex-wrap gap-1">
                      {popularStations.slice(0, 3).map((s) => (
                        <button
                          key={s.code}
                          onClick={() => setFromStation(s.code)}
                          className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-muted rounded hover:bg-accent/10"
                        >
                          {s.code}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-1.5 sm:space-y-2">
                    <Label className="text-xs sm:text-sm">To Station</Label>
                    <Input
                      placeholder="Enter station code or name"
                      value={toStation}
                      onChange={(e) => setToStation(e.target.value.toUpperCase())}
                      className="h-10 sm:h-12 text-sm"
                    />
                    <div className="flex flex-wrap gap-1">
                      {popularStations.slice(3, 6).map((s) => (
                        <button
                          key={s.code}
                          onClick={() => setToStation(s.code)}
                          className="text-[10px] sm:text-xs px-1.5 sm:px-2 py-0.5 sm:py-1 bg-muted rounded hover:bg-accent/10"
                        >
                          {s.code}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 sm:space-y-2">
                  <Label className="text-xs sm:text-sm">Journey Date</Label>
                  <Input
                    type="date"
                    value={journeyDate}
                    onChange={(e) => setJourneyDate(e.target.value)}
                    min={new Date().toISOString().split("T")[0]}
                    className="h-10 sm:h-12 text-sm"
                  />
                </div>

                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                  disabled={!isSearchValid}
                  onClick={handleSearch}
                >
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-1.5 sm:mr-2" />
                  Search Trains
                </Button>
              </div>
            )}

            {step === "trains" && (
              <div className="space-y-3 sm:space-y-4 animate-fade-in">
                <button
                  onClick={() => setStep("search")}
                  className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  Modify search
                </button>

                <div className="flex items-center justify-between p-2.5 sm:p-3 bg-muted/50 rounded-xl">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="text-sm sm:text-base font-semibold">{fromStation}</span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="text-sm sm:text-base font-semibold">{toStation}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="hidden sm:inline">{journeyDate}</span>
                    <span className="sm:hidden">{journeyDate.split('-').slice(1).join('/')}</span>
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {mockTrains.map((train) => (
                    <div key={train.id} className="border border-border rounded-xl p-3 sm:p-4">
                      <div className="flex items-start sm:items-center justify-between mb-2 sm:mb-3">
                        <div>
                          <p className="text-sm sm:text-base font-semibold">{train.name}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground">#{train.id}</p>
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1.5 sm:gap-2">
                            <span className="text-sm sm:text-base font-semibold">{train.departure}</span>
                            <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 text-muted-foreground" />
                            <span className="text-sm sm:text-base font-semibold">{train.arrival}</span>
                          </div>
                          <p className="text-[10px] sm:text-xs text-muted-foreground flex items-center gap-1 justify-end">
                            <Clock className="w-2.5 h-2.5 sm:w-3 sm:h-3" />
                            {train.duration}
                          </p>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {train.classes.map((cls) => (
                          <button
                            key={cls}
                            onClick={() => handleSelectTrain(train, cls)}
                            className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 sm:py-2 border border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all"
                          >
                            <Badge variant="secondary" className="text-[10px] sm:text-xs">{cls}</Badge>
                            <span className="text-xs sm:text-sm">
                              ₹{(train.fare as Record<string, number>)[cls]}
                            </span>
                            <span className={cn(
                              "text-[10px] sm:text-xs",
                              (train.availability as Record<string, number>)[cls] < 10
                                ? "text-warning"
                                : "text-success"
                            )}>
                              ({(train.availability as Record<string, number>)[cls]})
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {step === "passengers" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <button
                  onClick={() => setStep("trains")}
                  className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  Back to trains
                </button>

                <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-semibold truncate">{selectedTrain?.name}</p>
                    <p className="text-xs sm:text-sm text-muted-foreground">{fromStation} → {toStation}</p>
                  </div>
                  <Badge className="text-[10px] sm:text-xs flex-shrink-0">{selectedClass}</Badge>
                </div>

                <div className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between">
                    <Label className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                      <Users className="w-3 h-3 sm:w-4 sm:h-4" />
                      Passengers ({passengers.length}/6)
                    </Label>
                    {passengers.length < 6 && (
                      <Button variant="outline" size="sm" className="h-7 sm:h-8 text-[10px] sm:text-xs px-2 sm:px-3" onClick={addPassenger}>
                        + Add
                      </Button>
                    )}
                  </div>

                  {passengers.map((passenger, index) => (
                    <div key={index} className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-2.5 sm:p-3 border border-border rounded-lg">
                      <Input
                        placeholder="Full Name"
                        value={passenger.name}
                        onChange={(e) => updatePassenger(index, "name", e.target.value)}
                        className="h-9 sm:h-10 text-sm"
                      />
                      <div className="grid grid-cols-2 gap-2 sm:contents">
                        <Input
                          placeholder="Age"
                          type="number"
                          value={passenger.age}
                          onChange={(e) => updatePassenger(index, "age", e.target.value)}
                          className="h-9 sm:h-10 text-sm"
                        />
                        <select
                          value={passenger.gender}
                          onChange={(e) => updatePassenger(index, "gender", e.target.value)}
                          className="h-9 sm:h-10 rounded-md border border-input bg-background px-2 sm:px-3 text-sm"
                        >
                          <option value="M">Male</option>
                          <option value="F">Female</option>
                          <option value="O">Other</option>
                        </select>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl flex justify-between items-center">
                  <span className="text-sm sm:text-base font-medium">Total Fare</span>
                  <span className="text-lg sm:text-xl font-bold">₹{totalFare}</span>
                </div>

                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                  disabled={!passengers.every((p) => p.name && p.age)}
                  onClick={handleProceed}
                >
                  Proceed to Pay
                </Button>
              </div>
            )}

            {step === "confirm" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <button
                  onClick={() => setStep("passengers")}
                  className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3 h-3 sm:w-4 sm:h-4" />
                  Back to passengers
                </button>

                <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-2.5 sm:space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Train</span>
                    <span className="text-xs sm:text-sm font-medium truncate max-w-[55%] text-right">{selectedTrain?.id} - {selectedTrain?.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Route</span>
                    <span className="text-xs sm:text-sm font-medium">{fromStation} → {toStation}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Date</span>
                    <span className="text-xs sm:text-sm font-medium">{journeyDate}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Class</span>
                    <Badge variant="secondary" className="text-[10px] sm:text-xs">{selectedClass}</Badge>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Passengers</span>
                    <span className="text-xs sm:text-sm font-medium">{passengers.length}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Ticket Fare</span>
                    <span className="text-xs sm:text-sm font-medium">₹{totalFare}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-xs sm:text-sm text-muted-foreground">Commission (1%)</span>
                    <span className="text-xs sm:text-sm text-success font-medium">+₹{commission.toFixed(2)}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between items-center text-sm sm:text-lg font-bold">
                    <span>Total Amount</span>
                    <span>₹{totalFare}</span>
                  </div>
                </div>

                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                  onClick={handleConfirm}
                >
                  Confirm & Pay ₹{totalFare}
                </Button>
              </div>
            )}

            {step === "search" && (
              <div className="mt-4 sm:mt-6 p-2.5 sm:p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-1.5 sm:gap-2">
                <AlertCircle className="w-3 h-3 sm:w-4 sm:h-4 mt-0.5 flex-shrink-0" />
                <p>
                  IRCTC bookings require customer's mobile number and email for ticket confirmation.
                  Tatkal bookings open at 10 AM for AC classes and 11 AM for non-AC classes.
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

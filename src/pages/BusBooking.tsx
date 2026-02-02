import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ChevronRight,
  Bus,
  CheckCircle2,
  Loader2,
  ArrowLeft,
  Search,
  AlertCircle,
  Calendar,
  Clock,
  Star,
  ArrowRight,
  Wifi,
  Plug,
  Snowflake,
} from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

const popularCities = ["Mumbai", "Delhi", "Bangalore", "Pune", "Chennai", "Hyderabad"];

const mockBuses = [
  {
    id: "1",
    operator: "VRL Travels",
    type: "Volvo Multi-Axle A/C Sleeper",
    departure: "21:00",
    arrival: "06:30",
    duration: "9h 30m",
    rating: 4.5,
    fare: 1200,
    seatsAvailable: 12,
    amenities: ["wifi", "charging", "ac"],
  },
  {
    id: "2",
    operator: "Neeta Travels",
    type: "Mercedes Multi-Axle A/C Sleeper",
    departure: "22:30",
    arrival: "08:00",
    duration: "9h 30m",
    rating: 4.3,
    fare: 1450,
    seatsAvailable: 8,
    amenities: ["wifi", "charging", "ac"],
  },
  {
    id: "3",
    operator: "Paulo Travels",
    type: "Volvo A/C Semi-Sleeper",
    departure: "20:00",
    arrival: "05:30",
    duration: "9h 30m",
    rating: 4.1,
    fare: 850,
    seatsAvailable: 24,
    amenities: ["charging", "ac"],
  },
  {
    id: "4",
    operator: "MSRTC Shivneri",
    type: "Volvo A/C Seater",
    departure: "06:00",
    arrival: "12:30",
    duration: "6h 30m",
    rating: 4.0,
    fare: 650,
    seatsAvailable: 32,
    amenities: ["ac"],
  },
];

type Step = "search" | "buses" | "seats" | "confirm" | "processing" | "success";

export default function BusBooking() {
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [journeyDate, setJourneyDate] = useState("");
  const [step, setStep] = useState<Step>("search");
  const [selectedBus, setSelectedBus] = useState<typeof mockBuses[0] | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [passengerName, setPassengerName] = useState("");
  const [passengerMobile, setPassengerMobile] = useState("");

  const isSearchValid = fromCity && toCity && journeyDate && fromCity !== toCity;

  const handleSearch = () => {
    if (isSearchValid) {
      setStep("buses");
    }
  };

  const handleSelectBus = (bus: typeof mockBuses[0]) => {
    setSelectedBus(bus);
    setStep("seats");
  };

  const toggleSeat = (seat: string) => {
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else if (selectedSeats.length < 6) {
      setSelectedSeats([...selectedSeats, seat]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length > 0 && passengerName && passengerMobile.length === 10) {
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
    setFromCity("");
    setToCity("");
    setJourneyDate("");
    setStep("search");
    setSelectedBus(null);
    setSelectedSeats([]);
    setPassengerName("");
    setPassengerMobile("");
  };

  const totalFare = selectedBus ? selectedBus.fare * selectedSeats.length : 0;
  const commission = totalFare * 0.02;

  // Mock seat layout
  const seatRows = [
    ["1A", "1B", null, "1C", "1D"],
    ["2A", "2B", null, "2C", "2D"],
    ["3A", "3B", null, "3C", "3D"],
    ["4A", "4B", null, "4C", "4D"],
    ["5A", "5B", null, "5C", "5D"],
    ["6A", "6B", null, "6C", "6D"],
    ["7A", "7B", null, "7C", "7D"],
    ["8A", "8B", "8C", "8D", "8E"],
  ];
  const bookedSeats = ["2A", "3C", "4B", "5D", "7A", "7B"];

  return (
    <MainLayout>
      <div className="w-full max-w-4xl mx-auto space-y-4 sm:space-y-6">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
          <Link to="/" className="hover:text-foreground">Home</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <Link to="/services" className="hover:text-foreground">Services</Link>
          <ChevronRight className="w-3 h-3 sm:w-4 sm:h-4" />
          <span className="text-foreground">Bus Booking</span>
        </nav>

        {step === "success" ? (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-8 text-center animate-fade-in">
            <div className="w-16 h-16 sm:w-20 sm:h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
              <CheckCircle2 className="w-8 h-8 sm:w-10 sm:h-10 text-success" />
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-foreground mb-2">Booking Confirmed!</h2>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 sm:mb-6">
              {selectedBus?.operator} • {selectedSeats.length} Seat(s)
            </p>

            <div className="bg-muted/50 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 max-w-md mx-auto text-left">
              <div className="flex justify-between text-xs sm:text-sm mb-2 sm:mb-3">
                <span className="text-muted-foreground">Ticket ID</span>
                <span className="font-mono font-bold">BUS{Date.now().toString().slice(-8)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Operator</span>
                <span className="font-medium">{selectedBus?.operator}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Route</span>
                <span className="font-medium">{fromCity} → {toCity}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Date</span>
                <span className="font-medium">{journeyDate}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Departure</span>
                <span className="font-medium">{selectedBus?.departure}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Seats</span>
                <span className="font-medium">{selectedSeats.join(", ")}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm mb-2">
                <span className="text-muted-foreground">Commission Earned</span>
                <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xs sm:text-sm border-t border-border pt-2 mt-2">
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
            <p className="text-sm sm:text-base text-muted-foreground">Confirming your seats...</p>
          </div>
        ) : (
          <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
            <div className="flex items-center gap-3 mb-4 sm:mb-6">
              <div className="p-2 bg-accent/10 rounded-xl">
                <Bus className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
              </div>
              <div>
                <h1 className="text-lg sm:text-xl font-bold text-foreground">Bus Booking</h1>
                <p className="text-xs sm:text-sm text-muted-foreground">Book bus tickets across India</p>
              </div>
            </div>

            {step === "search" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">From City</Label>
                    <Input
                      placeholder="Enter city name"
                      value={fromCity}
                      onChange={(e) => setFromCity(e.target.value)}
                      className="h-10 sm:h-12 text-sm"
                    />
                    <div className="flex flex-wrap gap-1">
                      {popularCities.slice(0, 3).map((city) => (
                        <button
                          key={city}
                          onClick={() => setFromCity(city)}
                          className="text-[10px] sm:text-xs px-2 py-1 bg-muted rounded hover:bg-accent/10"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs sm:text-sm">To City</Label>
                    <Input
                      placeholder="Enter city name"
                      value={toCity}
                      onChange={(e) => setToCity(e.target.value)}
                      className="h-10 sm:h-12 text-sm"
                    />
                    <div className="flex flex-wrap gap-1">
                      {popularCities.slice(3, 6).map((city) => (
                        <button
                          key={city}
                          onClick={() => setToCity(city)}
                          className="text-[10px] sm:text-xs px-2 py-1 bg-muted rounded hover:bg-accent/10"
                        >
                          {city}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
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
                  <Search className="w-4 h-4 sm:w-5 sm:h-5 mr-2" />
                  Search Buses
                </Button>

                <div className="p-3 bg-muted/50 rounded-xl text-[10px] sm:text-xs text-muted-foreground flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <p>
                    Book bus tickets for state transport and private operators.
                    Free cancellation available on select buses.
                  </p>
                </div>
              </div>
            )}

            {step === "buses" && (
              <div className="space-y-3 sm:space-y-4 animate-fade-in">
                <button
                  onClick={() => setStep("search")}
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Modify search
                </button>

                <div className="flex items-center justify-between p-2.5 sm:p-3 bg-muted/50 rounded-xl text-sm">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <span className="font-semibold text-xs sm:text-sm">{fromCity}</span>
                    <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    <span className="font-semibold text-xs sm:text-sm">{toCity}</span>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground">
                    <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                    {journeyDate}
                  </div>
                </div>

                <div className="space-y-2 sm:space-y-3">
                  {mockBuses.map((bus) => (
                    <button
                      key={bus.id}
                      onClick={() => handleSelectBus(bus)}
                      className="w-full border border-border rounded-xl p-3 sm:p-4 text-left hover:border-accent transition-all"
                    >
                      <div className="flex items-start justify-between mb-1.5 sm:mb-2">
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold text-sm sm:text-base truncate">{bus.operator}</p>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">{bus.type}</p>
                        </div>
                        <div className="flex items-center gap-1 text-xs sm:text-sm flex-shrink-0 ml-2">
                          <Star className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-yellow-400 text-yellow-400" />
                          <span>{bus.rating}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-2 sm:mb-3">
                        <div className="flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm">
                          <Clock className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />
                          <span className="font-medium">{bus.departure}</span>
                          <ArrowRight className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-muted-foreground" />
                          <span className="font-medium">{bus.arrival}</span>
                          <span className="text-muted-foreground hidden sm:inline">({bus.duration})</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5 sm:gap-2">
                          {bus.amenities.includes("wifi") && <Wifi className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />}
                          {bus.amenities.includes("charging") && <Plug className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />}
                          {bus.amenities.includes("ac") && <Snowflake className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-muted-foreground" />}
                        </div>
                        <div className="text-right">
                          <p className="text-base sm:text-lg font-bold">₹{bus.fare}</p>
                          <p className={cn(
                            "text-[10px] sm:text-xs",
                            bus.seatsAvailable < 10 ? "text-warning" : "text-success"
                          )}>
                            {bus.seatsAvailable} seats left
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === "seats" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <button
                  onClick={() => setStep("buses")}
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Back to buses
                </button>

                <div className="p-2.5 sm:p-3 bg-muted/50 rounded-xl">
                  <p className="font-semibold text-sm sm:text-base">{selectedBus?.operator}</p>
                  <p className="text-xs sm:text-sm text-muted-foreground">{selectedBus?.type}</p>
                </div>

                {/* Seat Layout */}
                <div className="space-y-2">
                  <Label className="text-xs sm:text-sm">Select Seats (Max 6)</Label>
                  <div className="p-3 sm:p-4 bg-muted/30 rounded-xl overflow-x-auto">
                    <div className="flex justify-center mb-4">
                      <div className="w-8 h-8 bg-muted rounded flex items-center justify-center text-xs">🚌</div>
                    </div>
                    <div className="space-y-2 min-w-[280px]">
                      {seatRows.map((row, rowIndex) => (
                        <div key={rowIndex} className="flex justify-center gap-1">
                          {row.map((seat, seatIndex) => (
                            seat === null ? (
                              <div key={seatIndex} className="w-10 h-10" />
                            ) : (
                              <button
                                key={seat}
                                onClick={() => !bookedSeats.includes(seat) && toggleSeat(seat)}
                                disabled={bookedSeats.includes(seat)}
                                className={cn(
                                  "w-10 h-10 rounded text-xs font-medium transition-all",
                                  bookedSeats.includes(seat)
                                    ? "bg-muted text-muted-foreground cursor-not-allowed"
                                    : selectedSeats.includes(seat)
                                    ? "bg-accent text-accent-foreground"
                                    : "bg-background border border-border hover:border-accent"
                                )}
                              >
                                {seat}
                              </button>
                            )
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center gap-4 mt-4 text-xs">
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-background border border-border rounded" />
                        <span>Available</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-accent rounded" />
                        <span>Selected</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <div className="w-4 h-4 bg-muted rounded" />
                        <span>Booked</span>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedSeats.length > 0 && (
                  <div className="space-y-3 sm:space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label className="text-xs sm:text-sm">Passenger Name</Label>
                        <Input
                          placeholder="Enter full name"
                          value={passengerName}
                          onChange={(e) => setPassengerName(e.target.value)}
                          className="h-10 sm:h-11 text-sm"
                        />
                      </div>
                      <div className="space-y-1.5 sm:space-y-2">
                        <Label className="text-xs sm:text-sm">Mobile Number</Label>
                        <Input
                          placeholder="Enter mobile number"
                          value={passengerMobile}
                          onChange={(e) => setPassengerMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                          className="h-10 sm:h-11 text-sm"
                        />
                      </div>
                    </div>

                    <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl flex justify-between items-center">
                      <div className="min-w-0 flex-1 mr-2">
                        <span className="text-xs sm:text-sm text-muted-foreground">Selected: </span>
                        <span className="font-medium text-xs sm:text-sm truncate">{selectedSeats.join(", ")}</span>
                      </div>
                      <span className="text-lg sm:text-xl font-bold flex-shrink-0">₹{totalFare}</span>
                    </div>

                    <Button
                      className="w-full bg-accent hover:bg-accent/90 text-accent-foreground h-10 sm:h-12 text-sm sm:text-lg"
                      disabled={!passengerName || passengerMobile.length !== 10}
                      onClick={handleProceed}
                    >
                      Proceed to Pay
                    </Button>
                  </div>
                )}
              </div>
            )}

            {step === "confirm" && (
              <div className="space-y-4 sm:space-y-6 animate-fade-in">
                <button
                  onClick={() => setStep("seats")}
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  Back to seat selection
                </button>

                <div className="bg-muted/50 rounded-xl p-3 sm:p-4 space-y-2.5 sm:space-y-3">
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Operator</span>
                    <span className="font-medium text-right truncate ml-2 max-w-[60%]">{selectedBus?.operator}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Route</span>
                    <span className="font-medium">{fromCity} → {toCity}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground flex-shrink-0">Date & Time</span>
                    <span className="font-medium text-right truncate ml-2">{journeyDate} at {selectedBus?.departure}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Seats</span>
                    <span className="font-medium">{selectedSeats.join(", ")}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Passenger</span>
                    <span className="font-medium text-right truncate ml-2 max-w-[60%]">{passengerName}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Ticket Fare</span>
                    <span className="font-medium">₹{totalFare}</span>
                  </div>
                  <div className="flex justify-between text-xs sm:text-sm">
                    <span className="text-muted-foreground">Commission (2%)</span>
                    <span className="text-success font-medium">+₹{commission.toFixed(2)}</span>
                  </div>
                  <hr className="border-border" />
                  <div className="flex justify-between font-bold text-base sm:text-lg">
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
          </div>
        )}
      </div>
    </MainLayout>
  );
}

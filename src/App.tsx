import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import Services from "./pages/Services";
import MobileRecharge from "./pages/MobileRecharge";
import DTHRecharge from "./pages/DTHRecharge";
import AEPS from "./pages/AEPS";
import Electricity from "./pages/Electricity";
import MoneyTransfer from "./pages/MoneyTransfer";
import MicroATM from "./pages/MicroATM";
import MobilePostpaid from "./pages/MobilePostpaid";
import FASTagRecharge from "./pages/FASTagRecharge";
import WaterBill from "./pages/WaterBill";
import GasBill from "./pages/GasBill";
import Broadband from "./pages/Broadband";
import IRCTC from "./pages/IRCTC";
import BusBooking from "./pages/BusBooking";
import LifeInsurance from "./pages/LifeInsurance";
import VehicleInsurance from "./pages/VehicleInsurance";
import PANCard from "./pages/PANCard";
import AadhaarServices from "./pages/AadhaarServices";
import BankingServices from "./pages/BankingServices";
import RechargeServices from "./pages/RechargeServices";
import UtilityServices from "./pages/UtilityServices";
import TravelServices from "./pages/TravelServices";
import InsuranceServices from "./pages/InsuranceServices";
import EgovServices from "./pages/EgovServices";
import Reports from "./pages/Reports";
import Wallet from "./pages/Wallet";
import Profile from "./pages/Profile";
import Support from "./pages/Support";
import Notifications from "./pages/Notifications";
import Settings from "./pages/Settings";
import TransactionHistory from "./pages/TransactionHistory";
import LPGBooking from "./pages/LPGBooking";
import CreditCardBill from "./pages/CreditCardBill";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Index />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/banking" element={<BankingServices />} />
          <Route path="/services/recharge" element={<RechargeServices />} />
          <Route path="/services/utilities" element={<UtilityServices />} />
          <Route path="/services/travel" element={<TravelServices />} />
          <Route path="/services/insurance" element={<InsuranceServices />} />
          <Route path="/services/egov" element={<EgovServices />} />
          <Route path="/services/recharge/mobile" element={<MobileRecharge />} />
          <Route path="/services/recharge/dth" element={<DTHRecharge />} />
          <Route path="/services/banking/aeps" element={<AEPS />} />
          <Route path="/services/utilities/electricity" element={<Electricity />} />
          <Route path="/services/banking/dmt" element={<MoneyTransfer />} />
          <Route path="/services/banking/micro-atm" element={<MicroATM />} />
          <Route path="/services/recharge/postpaid" element={<MobilePostpaid />} />
          <Route path="/services/recharge/fastag" element={<FASTagRecharge />} />
          <Route path="/services/utilities/water" element={<WaterBill />} />
          <Route path="/services/utilities/gas" element={<GasBill />} />
          <Route path="/services/utilities/broadband" element={<Broadband />} />
          <Route path="/services/travel/irctc" element={<IRCTC />} />
          <Route path="/services/travel/bus" element={<BusBooking />} />
          <Route path="/services/insurance/life" element={<LifeInsurance />} />
          <Route path="/services/insurance/vehicle" element={<VehicleInsurance />} />
          <Route path="/services/egov/pan" element={<PANCard />} />
          <Route path="/services/egov/aadhaar" element={<AadhaarServices />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/wallet" element={<Wallet />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/support" element={<Support />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/transactions" element={<TransactionHistory />} />
          <Route path="/services/utilities/lpg" element={<LPGBooking />} />
          <Route path="/services/utilities/credit-card" element={<CreditCardBill />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

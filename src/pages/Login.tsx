import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, Smartphone, Lock, ArrowRight, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

type Step = "login" | "otp";

export default function Login() {
  const [step, setStep] = useState<Step>("login");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep("otp");
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/");
    }, 1000);
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-primary via-primary to-primary/90 text-primary-foreground p-12 flex-col justify-between">
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 rounded-xl bg-primary-foreground/20 flex items-center justify-center">
              <span className="text-2xl font-bold">RP</span>
            </div>
            <span className="text-2xl font-bold">RetailPay</span>
          </div>
          
          <div className="max-w-md">
            <h1 className="text-4xl font-bold mb-6 leading-tight">
              Empower Your Business with Digital Services
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8">
              Join 50,000+ retailers providing banking, recharge, and bill payment services to their customers.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary-foreground/20 rounded-lg">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">Secure & Trusted</h3>
              <p className="text-sm text-primary-foreground/70">Bank-grade security with 2FA authentication</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-2 bg-primary-foreground/20 rounded-lg">
              <Smartphone className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold mb-1">100+ Services</h3>
              <p className="text-sm text-primary-foreground/70">Banking, recharge, bills, insurance & more</p>
            </div>
          </div>
        </div>

        <p className="text-sm text-primary-foreground/60">
          © 2024 RetailPay. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center">
              <span className="text-2xl font-bold text-primary-foreground">RP</span>
            </div>
            <span className="text-2xl font-bold text-foreground">RetailPay</span>
          </div>

          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-foreground mb-2">
              {step === "login" ? "Welcome Back" : "Verify OTP"}
            </h2>
            <p className="text-muted-foreground">
              {step === "login" 
                ? "Enter your credentials to access your account" 
                : `We've sent a 6-digit code to ${mobile.slice(0, 2)}****${mobile.slice(-2)}`}
            </p>
          </div>

          {step === "login" ? (
            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="mobile">Mobile Number / Username</Label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="mobile"
                    type="text"
                    placeholder="Enter mobile number"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    className="pl-11 h-12"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="password">Password / PIN</Label>
                  <Button type="button" variant="link" className="text-accent p-0 h-auto text-sm">
                    Forgot Password?
                  </Button>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                  <Input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="pl-11 pr-11 h-12"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground text-lg"
                disabled={loading}
              >
                {loading ? "Signing in..." : "Sign In"}
                {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp} className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="otp">Enter OTP</Label>
                <Input
                  id="otp"
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                  className="h-14 text-center text-2xl tracking-[0.5em] font-mono"
                  maxLength={6}
                  required
                />
              </div>

              <Button 
                type="submit" 
                className="w-full h-12 bg-accent hover:bg-accent/90 text-accent-foreground text-lg"
                disabled={loading || otp.length !== 6}
              >
                {loading ? "Verifying..." : "Verify & Continue"}
                {!loading && <ArrowRight className="w-5 h-5 ml-2" />}
              </Button>

              <div className="text-center">
                <button 
                  type="button"
                  className="text-sm text-muted-foreground hover:text-accent"
                  onClick={() => setStep("login")}
                >
                  ← Back to Login
                </button>
              </div>

              <div className="text-center">
                <Button type="button" variant="link" className="text-accent">
                  Resend OTP
                </Button>
              </div>
            </form>
          )}

          <p className="text-center text-sm text-muted-foreground mt-8">
            New retailer?{" "}
            <Button variant="link" className="text-accent p-0 h-auto">
              Register Now
            </Button>
          </p>
        </div>
      </div>
    </div>
  );
}

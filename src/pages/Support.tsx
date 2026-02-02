import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Phone,
  MessageCircle,
  Mail,
  ChevronDown,
  ChevronUp,
  Clock,
  Send,
  CheckCircle2,
  Headphones,
  FileText,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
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

const faqs = [
  {
    question: "How do I add money to my wallet?",
    answer: "Go to Wallet > Add Money. You can add money using UPI, Net Banking, or by scanning QR code. Minimum amount is ₹100. Wallet will be credited within 2-5 minutes after successful payment.",
  },
  {
    question: "What should I do if a transaction fails but money is deducted?",
    answer: "Failed transactions are automatically refunded within 24-48 hours. If you don't receive the refund, please raise a support ticket with the transaction ID. Our team will investigate and process the refund.",
  },
  {
    question: "How do I check my commission earnings?",
    answer: "You can view your commission earnings in the Reports section. Filter by date range to see detailed commission breakdown for each service. Commission is credited to your wallet instantly after successful transactions.",
  },
  {
    question: "What are the AEPS transaction limits?",
    answer: "AEPS Cash Withdrawal: Min ₹100, Max ₹10,000 per transaction. Balance Inquiry and Mini Statement are free services. Daily limit is ₹50,000 across all transactions.",
  },
  {
    question: "How do I transfer money from wallet to bank account?",
    answer: "Go to Wallet > Transfer. Select your saved bank account or add a new one. Enter the amount (min ₹100) and confirm. Transfers via IMPS are processed within 1-2 hours on business days.",
  },
  {
    question: "Why is my KYC pending?",
    answer: "KYC verification typically takes 24-48 hours. Ensure you've uploaded clear photos of your Aadhaar and PAN card. If pending for more than 48 hours, please contact support with your retailer ID.",
  },
];

const issueCategories = [
  "Transaction Failed",
  "Refund Not Received",
  "Commission Issue",
  "Wallet Problem",
  "KYC Verification",
  "Login Issue",
  "Other",
];

const recentTickets = [
  { id: "TKT001234", subject: "Refund pending for TXN001200", status: "open", date: "2024-01-08" },
  { id: "TKT001230", subject: "Commission not credited", status: "resolved", date: "2024-01-06" },
];

export default function Support() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showTicketDialog, setShowTicketDialog] = useState(false);
  const [ticketSubmitted, setTicketSubmitted] = useState(false);
  const [ticketForm, setTicketForm] = useState({
    category: "",
    transactionId: "",
    subject: "",
    description: "",
  });

  const handleSubmitTicket = () => {
    if (ticketForm.category && ticketForm.subject && ticketForm.description) {
      setTicketSubmitted(true);
      setTimeout(() => {
        setShowTicketDialog(false);
        setTicketSubmitted(false);
        setTicketForm({ category: "", transactionId: "", subject: "", description: "" });
      }, 2500);
    }
  };

  return (
    <MainLayout>
      <div className="w-full max-w-5xl mx-auto space-y-4 sm:space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-xl sm:text-2xl font-bold text-foreground">Help & Support</h1>
          <p className="text-sm sm:text-base text-muted-foreground">Get help with your queries and issues</p>
        </div>

        {/* Quick Contact Options */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
          <a
            href="tel:1800-123-4567"
            className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card rounded-xl border border-border hover:border-accent transition-colors"
          >
            <div className="p-2.5 sm:p-3 bg-success/10 rounded-xl">
              <Phone className="w-5 h-5 sm:w-6 sm:h-6 text-success" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm sm:text-base">Call Us</p>
              <p className="text-xs sm:text-sm text-muted-foreground">1800-123-4567</p>
              <p className="text-[10px] sm:text-xs text-success">Toll Free</p>
            </div>
          </a>

          <a
            href="https://wa.me/919876543210"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card rounded-xl border border-border hover:border-accent transition-colors"
          >
            <div className="p-2.5 sm:p-3 bg-[#25D366]/10 rounded-xl">
              <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#25D366]" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm sm:text-base">WhatsApp</p>
              <p className="text-xs sm:text-sm text-muted-foreground">+91 98765 43210</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">Quick Response</p>
            </div>
          </a>

          <a
            href="mailto:support@retailpay.com"
            className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 bg-card rounded-xl border border-border hover:border-accent transition-colors"
          >
            <div className="p-2.5 sm:p-3 bg-accent/10 rounded-xl">
              <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-accent" />
            </div>
            <div>
              <p className="font-semibold text-foreground text-sm sm:text-base">Email</p>
              <p className="text-xs sm:text-sm text-muted-foreground truncate">support@retailpay.com</p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">24hr Response</p>
            </div>
          </a>
        </div>

        {/* Support Hours Banner */}
        <div className="flex items-start sm:items-center gap-3 p-3 sm:p-4 bg-primary/5 border border-primary/20 rounded-xl">
          <Clock className="w-4 h-4 sm:w-5 sm:h-5 text-primary flex-shrink-0 mt-0.5 sm:mt-0" />
          <div>
            <p className="font-medium text-foreground text-sm sm:text-base">Support Hours</p>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Mon - Sat: 9:00 AM - 9:00 PM | Sun: 10:00 AM - 6:00 PM
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* FAQ Section */}
          <div className="lg:col-span-2 space-y-3 sm:space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base sm:text-lg font-semibold text-foreground flex items-center gap-2">
                <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-accent" />
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-2 sm:space-y-3">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-card rounded-xl border border-border overflow-hidden"
                >
                  <button
                    onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                    className="w-full flex items-center justify-between p-3 sm:p-4 text-left hover:bg-muted/30 transition-colors"
                  >
                    <span className="font-medium text-foreground text-sm sm:text-base pr-3 sm:pr-4">{faq.question}</span>
                    {expandedFaq === index ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground flex-shrink-0" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-3 sm:px-4 pb-3 sm:pb-4 text-muted-foreground text-xs sm:text-sm border-t border-border pt-3">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar - Raise Ticket & Recent Tickets */}
          <div className="space-y-3 sm:space-y-4">
            {/* Raise Ticket Card */}
            <div className="bg-gradient-to-br from-accent to-accent/80 rounded-xl p-4 sm:p-5 text-accent-foreground">
              <div className="flex items-center gap-3 mb-3">
                <Headphones className="w-6 h-6 sm:w-8 sm:h-8" />
                <div>
                  <h3 className="font-semibold text-sm sm:text-base">Need More Help?</h3>
                  <p className="text-xs sm:text-sm opacity-90">Raise a support ticket</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm opacity-80 mb-3 sm:mb-4">
                Our support team typically responds within 4-6 hours during business hours.
              </p>
              <Button
                onClick={() => setShowTicketDialog(true)}
                className="w-full h-9 sm:h-10 text-xs sm:text-sm bg-accent-foreground/20 hover:bg-accent-foreground/30 text-accent-foreground"
              >
                <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-2" />
                Raise Ticket
              </Button>
            </div>

            {/* Recent Tickets */}
            <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
              <h3 className="font-semibold text-foreground text-sm sm:text-base mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-accent" />
                Your Recent Tickets
              </h3>
              {recentTickets.length > 0 ? (
                <div className="space-y-2 sm:space-y-3">
                  {recentTickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="p-2.5 sm:p-3 bg-muted/30 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[10px] sm:text-xs text-muted-foreground">
                          {ticket.id}
                        </span>
                        <Badge variant={ticket.status === "open" ? "pending" : "success"} className="text-[10px] sm:text-xs">
                          {ticket.status === "open" ? "Open" : "Resolved"}
                        </Badge>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-foreground truncate">
                        {ticket.subject}
                      </p>
                      <p className="text-[10px] sm:text-xs text-muted-foreground mt-1">{ticket.date}</p>
                    </div>
                  ))}
                  <Button variant="outline" size="sm" className="w-full h-8 sm:h-9 text-xs sm:text-sm">
                    View All Tickets
                    <ExternalLink className="w-3 h-3 ml-2" />
                  </Button>
                </div>
              ) : (
                <p className="text-xs sm:text-sm text-muted-foreground">No recent tickets</p>
              )}
            </div>

            {/* Quick Links */}
            <div className="bg-card rounded-xl border border-border p-3 sm:p-4">
              <h3 className="font-semibold text-foreground text-sm sm:text-base mb-3">Quick Links</h3>
              <div className="space-y-2">
                <a
                  href="#"
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Commission Rate Card
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Terms & Conditions
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Refund Policy
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-xs sm:text-sm text-muted-foreground hover:text-accent transition-colors"
                >
                  <ExternalLink className="w-3 h-3" />
                  Video Tutorials
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Raise Ticket Dialog */}
        <Dialog open={showTicketDialog} onOpenChange={setShowTicketDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {ticketSubmitted ? "Ticket Submitted!" : "Raise Support Ticket"}
              </DialogTitle>
            </DialogHeader>

            {!ticketSubmitted ? (
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Issue Category *</Label>
                  <Select
                    value={ticketForm.category}
                    onValueChange={(value) => setTicketForm({ ...ticketForm, category: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      {issueCategories.map((cat) => (
                        <SelectItem key={cat} value={cat}>
                          {cat}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Transaction ID (if applicable)</Label>
                  <Input
                    placeholder="e.g., TXN001234"
                    value={ticketForm.transactionId}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, transactionId: e.target.value })
                    }
                  />
                </div>

                <div className="space-y-2">
                  <Label>Subject *</Label>
                  <Input
                    placeholder="Brief description of the issue"
                    value={ticketForm.subject}
                    onChange={(e) => setTicketForm({ ...ticketForm, subject: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label>Description *</Label>
                  <Textarea
                    placeholder="Please describe your issue in detail..."
                    rows={4}
                    value={ticketForm.description}
                    onChange={(e) =>
                      setTicketForm({ ...ticketForm, description: e.target.value })
                    }
                  />
                </div>

                <div className="p-3 bg-muted/50 rounded-lg text-xs text-muted-foreground">
                  Our support team will respond within 4-6 hours during business hours. For
                  urgent issues, please call our helpline.
                </div>

                <Button
                  className="w-full bg-accent hover:bg-accent/90"
                  onClick={handleSubmitTicket}
                  disabled={!ticketForm.category || !ticketForm.subject || !ticketForm.description}
                >
                  Submit Ticket
                </Button>
              </div>
            ) : (
              <div className="py-8 text-center">
                <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-success" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Ticket Raised Successfully!</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Your ticket ID is{" "}
                  <span className="font-mono font-medium">TKT{Date.now().toString().slice(-6)}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  We'll get back to you within 4-6 hours.
                </p>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
}

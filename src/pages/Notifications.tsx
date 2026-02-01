import { useState } from "react";
import { MainLayout } from "@/components/layout/MainLayout";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  CheckCircle2,
  AlertTriangle,
  IndianRupee,
  Megaphone,
  Settings,
  Check,
  CheckCheck,
  Trash2,
  Filter,
} from "lucide-react";
import { cn } from "@/lib/utils";

type NotificationType = "all" | "transaction" | "alert" | "promotion" | "system";

interface Notification {
  id: string;
  type: "transaction" | "alert" | "promotion" | "system";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionUrl?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "transaction",
    title: "Transaction Successful",
    message: "Mobile recharge of ₹299 for 9876543210 completed successfully. Commission: ₹4.50",
    timestamp: "2 mins ago",
    read: false,
  },
  {
    id: "2",
    type: "alert",
    title: "Low Wallet Balance",
    message: "Your wallet balance is below ₹1,000. Add money to continue transactions.",
    timestamp: "15 mins ago",
    read: false,
  },
  {
    id: "3",
    type: "promotion",
    title: "Bonus Commission Week!",
    message: "Earn 2x commission on all AEPS transactions this week. Valid till Sunday.",
    timestamp: "1 hour ago",
    read: false,
  },
  {
    id: "4",
    type: "system",
    title: "KYC Verified",
    message: "Your KYC documents have been verified successfully. All services are now active.",
    timestamp: "3 hours ago",
    read: true,
  },
  {
    id: "5",
    type: "transaction",
    title: "Transaction Failed",
    message: "DTH recharge of ₹450 for customer failed. Amount refunded to wallet.",
    timestamp: "5 hours ago",
    read: true,
  },
  {
    id: "6",
    type: "alert",
    title: "Scheduled Maintenance",
    message: "AEPS services will be unavailable on Sunday 2 AM - 4 AM for maintenance.",
    timestamp: "Yesterday",
    read: true,
  },
  {
    id: "7",
    type: "promotion",
    title: "New Service: Insurance",
    message: "Now offer life and vehicle insurance to your customers. Start earning today!",
    timestamp: "Yesterday",
    read: true,
  },
  {
    id: "8",
    type: "transaction",
    title: "Commission Credited",
    message: "Daily commission of ₹1,250 has been credited to your wallet.",
    timestamp: "2 days ago",
    read: true,
  },
  {
    id: "9",
    type: "system",
    title: "Password Changed",
    message: "Your account password was changed successfully. If this wasn't you, contact support.",
    timestamp: "3 days ago",
    read: true,
  },
  {
    id: "10",
    type: "alert",
    title: "New Login Detected",
    message: "A new login was detected from Chrome on Windows. Location: Mumbai, India.",
    timestamp: "4 days ago",
    read: true,
  },
];

const filterTabs: { label: string; value: NotificationType; icon: React.ElementType }[] = [
  { label: "All", value: "all", icon: Bell },
  { label: "Transactions", value: "transaction", icon: IndianRupee },
  { label: "Alerts", value: "alert", icon: AlertTriangle },
  { label: "Promotions", value: "promotion", icon: Megaphone },
  { label: "System", value: "system", icon: Settings },
];

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "transaction":
      return <IndianRupee className="w-5 h-5" />;
    case "alert":
      return <AlertTriangle className="w-5 h-5" />;
    case "promotion":
      return <Megaphone className="w-5 h-5" />;
    case "system":
      return <Settings className="w-5 h-5" />;
  }
};

const getNotificationColor = (type: Notification["type"]) => {
  switch (type) {
    case "transaction":
      return "bg-success/10 text-success";
    case "alert":
      return "bg-warning/10 text-warning";
    case "promotion":
      return "bg-accent/10 text-accent";
    case "system":
      return "bg-primary/10 text-primary";
  }
};

export default function Notifications() {
  const [notifications, setNotifications] = useState(mockNotifications);
  const [activeFilter, setActiveFilter] = useState<NotificationType>("all");
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);

  const filteredNotifications = notifications.filter((n) => {
    const typeMatch = activeFilter === "all" || n.type === activeFilter;
    const readMatch = !showUnreadOnly || !n.read;
    return typeMatch && readMatch;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const clearAllRead = () => {
    setNotifications((prev) => prev.filter((n) => !n.read));
  };

  return (
    <MainLayout>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-foreground flex items-center gap-2">
              Notifications
              {unreadCount > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {unreadCount} new
                </Badge>
              )}
            </h1>
            <p className="text-muted-foreground">Stay updated with your transactions and alerts</p>
          </div>
          <div className="flex items-center gap-2">
            {unreadCount > 0 && (
              <Button variant="outline" size="sm" onClick={markAllAsRead}>
                <CheckCheck className="w-4 h-4 mr-2" />
                Mark all read
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={clearAllRead}
              className="text-muted-foreground"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear read
            </Button>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const count =
                tab.value === "all"
                  ? notifications.length
                  : notifications.filter((n) => n.type === tab.value).length;
              return (
                <Button
                  key={tab.value}
                  variant={activeFilter === tab.value ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveFilter(tab.value)}
                  className={cn(
                    "gap-2",
                    activeFilter === tab.value && "bg-accent hover:bg-accent/90"
                  )}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  <span className="text-xs opacity-70">({count})</span>
                </Button>
              );
            })}
          </div>
          <Button
            variant={showUnreadOnly ? "default" : "ghost"}
            size="sm"
            onClick={() => setShowUnreadOnly(!showUnreadOnly)}
            className={cn(showUnreadOnly && "bg-primary hover:bg-primary/90")}
          >
            <Filter className="w-4 h-4 mr-2" />
            Unread only
          </Button>
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                className={cn(
                  "group relative flex gap-4 p-4 bg-card rounded-xl border transition-all",
                  notification.read
                    ? "border-border"
                    : "border-accent/50 bg-accent/5"
                )}
              >
                {/* Icon */}
                <div
                  className={cn(
                    "flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center",
                    getNotificationColor(notification.type)
                  )}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <h3
                        className={cn(
                          "font-medium",
                          notification.read ? "text-foreground" : "text-foreground"
                        )}
                      >
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-accent flex-shrink-0" />
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {notification.timestamp}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                    {notification.message}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    {!notification.read && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 text-xs"
                        onClick={() => markAsRead(notification.id)}
                      >
                        <Check className="w-3 h-3 mr-1" />
                        Mark as read
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 text-xs text-muted-foreground hover:text-destructive"
                      onClick={() => deleteNotification(notification.id)}
                    >
                      <Trash2 className="w-3 h-3 mr-1" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                <Bell className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="text-lg font-medium text-foreground mb-2">No notifications</h3>
              <p className="text-muted-foreground text-sm">
                {showUnreadOnly
                  ? "You're all caught up! No unread notifications."
                  : "You don't have any notifications yet."}
              </p>
            </div>
          )}
        </div>

        {/* Summary Card */}
        {notifications.length > 0 && (
          <div className="bg-muted/30 rounded-xl p-4 border border-border">
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-success" />
                <span className="text-muted-foreground">Transactions:</span>
                <span className="font-medium">
                  {notifications.filter((n) => n.type === "transaction").length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-warning" />
                <span className="text-muted-foreground">Alerts:</span>
                <span className="font-medium">
                  {notifications.filter((n) => n.type === "alert").length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent" />
                <span className="text-muted-foreground">Promotions:</span>
                <span className="font-medium">
                  {notifications.filter((n) => n.type === "promotion").length}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="text-muted-foreground">System:</span>
                <span className="font-medium">
                  {notifications.filter((n) => n.type === "system").length}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

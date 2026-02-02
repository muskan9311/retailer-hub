import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, CheckCircle2, Edit } from "lucide-react";

interface ProfileHeaderProps {
  name: string;
  initials: string;
  agentId: string;
  phone: string;
  email: string;
  location: string;
  isKycVerified: boolean;
  onEditClick?: () => void;
}

export function ProfileHeader({
  name,
  initials,
  agentId,
  phone,
  email,
  location,
  isKycVerified,
  onEditClick,
}: ProfileHeaderProps) {
  return (
    <div className="bg-card rounded-xl sm:rounded-2xl border border-border p-4 sm:p-6">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
        {/* Avatar */}
        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground text-2xl sm:text-3xl font-bold flex-shrink-0">
          {initials}
        </div>

        {/* Info */}
        <div className="flex-1 text-center sm:text-left w-full">
          <div className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-3 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-foreground">{name}</h1>
            {isKycVerified && (
              <Badge variant="success" className="gap-1 text-xs">
                <CheckCircle2 className="w-3 h-3" />
                KYC Verified
              </Badge>
            )}
          </div>
          <p className="text-sm sm:text-base text-muted-foreground mb-2">BC Agent ID: {agentId}</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm text-muted-foreground">
            <span className="flex items-center justify-center sm:justify-start gap-1">
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {phone}
            </span>
            <span className="flex items-center justify-center sm:justify-start gap-1">
              <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="truncate max-w-[180px] sm:max-w-none">{email}</span>
            </span>
            <span className="flex items-center justify-center sm:justify-start gap-1">
              <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              {location}
            </span>
          </div>
        </div>

        {/* Edit Button */}
        <Button variant="outline" size="sm" onClick={onEditClick} className="w-full sm:w-auto h-9 sm:h-10 text-xs sm:text-sm mt-2 sm:mt-0">
          <Edit className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" />
          Edit Profile
        </Button>
      </div>
    </div>
  );
}

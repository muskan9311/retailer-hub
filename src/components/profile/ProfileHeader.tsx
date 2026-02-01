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
    <div className="bg-card rounded-2xl border border-border p-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center text-primary-foreground text-3xl font-bold">
          {initials}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-foreground">{name}</h1>
            {isKycVerified && (
              <Badge variant="success" className="gap-1">
                <CheckCircle2 className="w-3 h-3" />
                KYC Verified
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground mb-2">BC Agent ID: {agentId}</p>
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              {phone}
            </span>
            <span className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {email}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {location}
            </span>
          </div>
        </div>
        <Button variant="outline" onClick={onEditClick}>
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>
    </div>
  );
}

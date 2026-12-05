import type { LegalIcon as LegalIconName } from "@/types";
import {
  Building2,
  FileText,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  TriangleAlert,
  Users,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<LegalIconName, LucideIcon> = {
  lock: Lock,
  users: Users,
  shield: ShieldCheck,
  file: FileText,
  alert: TriangleAlert,
  building: Building2,
  key: KeyRound,
  refresh: RefreshCw,
};

interface LegalIconProps {
  name: LegalIconName;
  className?: string;
}

/** The icon of a plain-words summary card. */
export default function LegalIcon({ name, className }: LegalIconProps) {
  const Icon = ICONS[name];
  return <Icon aria-hidden strokeWidth={1.75} className={className} />;
}

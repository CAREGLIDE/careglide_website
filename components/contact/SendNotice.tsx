import { CONTACT_SEND_MESSAGES } from "@/constants/contact";
import { cn } from "@/lib/utils";
import type { ContactSendStatus } from "@/types";

interface SendNoticeProps {
  status: ContactSendStatus | null;
  /** Use on the dark subscribe band. */
  onDark?: boolean;
  className?: string;
}

/** Tells the visitor what happened after a form was sent. Always mounted so it is announced. */
export default function SendNotice({ status, onDark = false, className }: SendNoticeProps) {
  return (
    <p
      role="status"
      aria-live="polite"
      className={cn(
        "fs-14 leading-[1.35] empty:hidden",
        onDark ? "text-on-dark" : "text-slate-strong",
        status === "not-connected" && (onDark ? "text-amber-300" : "text-amber-700"),
        className,
      )}
    >
      {status && CONTACT_SEND_MESSAGES[status]}
    </p>
  );
}

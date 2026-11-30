import type { ContactLine } from "@/lib/contact-details";
import { cn } from "@/lib/utils";

interface ContactLinkProps {
  line: ContactLine;
  /** Classes for the link state (underline, hover colour). */
  className?: string;
  /** Open in a new tab (social profiles). */
  external?: boolean;
}

/** A contact detail or social profile: a link when it has a URL, plain text until then. */
export default function ContactLink({ line, className, external = false }: ContactLinkProps) {
  if (!line.href) return <span>{line.value}</span>;

  return (
    <a
      href={line.href}
      className={cn(className)}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {line.value}
    </a>
  );
}

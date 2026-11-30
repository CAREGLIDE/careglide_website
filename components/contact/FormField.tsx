import { CONTACT_FORM } from "@/constants/contact";
import { cn } from "@/lib/utils";
import type { ContactField } from "@/types";
import { ChevronDown } from "lucide-react";

interface FormFieldProps {
  field: ContactField;
  value: string;
  error?: string;
  onChange: (value: string) => void;
  className?: string;
}

const CONTROL =
  "fs-15 text-ink w-full r-10 bg-white px-14 leading-[1.3] outline-none ring-1 ring-transparent transition-shadow duration-300 hover:ring-sky-deep focus:ring-2 focus:ring-brand aria-invalid:ring-2 aria-invalid:ring-rose-500";

/** A labelled control for the message form: text input, textarea or select. */
export default function FormField({ field, value, error, onChange, className }: FormFieldProps) {
  const id = `contact-${field.name}`;
  const errorId = `${id}-error`;
  const shared = {
    id,
    name: field.name,
    value,
    required: field.required,
    autoComplete: field.autoComplete,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
  };

  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <label htmlFor={id} className="fs-13 leading-[1.1] text-slate">
        {field.label}
        {field.required && <span className="sr-only"> (required)</span>}
      </label>

      {field.kind === "textarea" && (
        <textarea
          {...shared}
          rows={5}
          onChange={(event) => onChange(event.target.value)}
          className={cn(CONTROL, "h-150 resize-none py-12")}
        />
      )}

      {field.kind === "select" && (
        <div className="relative">
          <select
            {...shared}
            onChange={(event) => onChange(event.target.value)}
            className={cn(
              CONTROL,
              "h-46 cursor-pointer appearance-none pr-40",
              !value && "text-slate",
            )}
          >
            <option value="">{CONTACT_FORM.selectPlaceholder}</option>
            {field.options?.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden
            strokeWidth={1.75}
            className="pointer-events-none absolute top-1/2 right-14 size-16 -translate-y-1/2 text-slate"
          />
        </div>
      )}

      {field.kind !== "textarea" && field.kind !== "select" && (
        <input
          {...shared}
          type={field.kind}
          onChange={(event) => onChange(event.target.value)}
          className={cn(CONTROL, "h-46")}
        />
      )}

      {error && (
        <p id={errorId} className="fs-13 leading-[1.2] text-rose-600">
          {error}
        </p>
      )}
    </div>
  );
}

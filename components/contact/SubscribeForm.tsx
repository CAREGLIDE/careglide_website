"use client";

import SendNotice from "@/components/contact/SendNotice";
import PillButton from "@/components/shared/PillButton";
import { CONTACT_ERRORS, CONTACT_UPDATES } from "@/constants/contact";
import { isValidEmail, subscribeToUpdates } from "@/lib/contact";
import type { ContactSendStatus } from "@/types";
import { useState, type FormEvent } from "react";

/** Email field and Subscribe button for product updates. */
export default function SubscribeForm() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<ContactSendStatus | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setError(email.trim() ? CONTACT_ERRORS.email : CONTACT_ERRORS.required);
      event.currentTarget.querySelector<HTMLElement>("input")?.focus();
      return;
    }

    setStatus(await subscribeToUpdates(email));
  };

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      className="flex w-full flex-col gap-10 lg:w-auto lg:items-end"
    >
      <div className="flex w-full items-end gap-10 lg:w-auto">
        <label htmlFor="updates-email" className="sr-only">
          {CONTACT_UPDATES.label}
        </label>
        <input
          id="updates-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          value={email}
          placeholder={CONTACT_UPDATES.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "updates-email-error" : undefined}
          onChange={(event) => {
            setEmail(event.target.value);
            setError("");
            setStatus(null);
          }}
          className="h-46 min-w-0 flex-1 r-10 bg-navy-field px-14 fs-15 leading-[1.3] text-white ring-1 ring-transparent transition-shadow duration-300 outline-none placeholder:text-on-dark-muted hover:ring-navy-soft focus:ring-2 focus:ring-sky aria-invalid:ring-2 aria-invalid:ring-rose-400 lg:w-420 lg:flex-none"
        />
        <PillButton type="submit" tone="light">
          {CONTACT_UPDATES.submit}
        </PillButton>
      </div>
      {error && (
        <p id="updates-email-error" className="fs-13 leading-[1.2] text-rose-300">
          {error}
        </p>
      )}
      <SendNotice status={status} onDark />
    </form>
  );
}

"use client";

import FormField from "@/components/contact/FormField";
import SendNotice from "@/components/contact/SendNotice";
import PillButton from "@/components/shared/PillButton";
import { CONTACT_EMPTY_VALUES, CONTACT_FIELDS, CONTACT_FORM } from "@/constants/contact";
import { sendContactMessage, validateContactForm } from "@/lib/contact";
import type {
  ContactFieldName,
  ContactFormErrors,
  ContactFormValues,
  ContactSendStatus,
} from "@/types";
import { useState, type FormEvent } from "react";

/** The "Send us a message" form: validates, then hands the message to lib/contact.ts. */
export default function ContactForm() {
  const [values, setValues] = useState<ContactFormValues>(CONTACT_EMPTY_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [status, setStatus] = useState<ContactSendStatus | null>(null);

  const setValue = (name: ContactFieldName, value: string) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setStatus(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const found = validateContactForm(values);
    setErrors(found);

    const firstInvalid = CONTACT_FIELDS.find((field) => found[field.name]);
    if (firstInvalid) {
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus(await sendContactMessage(values));
  };

  return (
    <form noValidate onSubmit={handleSubmit} className="flex w-full flex-col items-start gap-14">
      <div className="grid w-full grid-cols-1 gap-14 lg:grid-cols-2">
        {CONTACT_FIELDS.map((field) => (
          <FormField
            key={field.name}
            field={field}
            value={values[field.name]}
            error={errors[field.name]}
            onChange={(value) => setValue(field.name, value)}
            className={field.width === "full" ? "lg:col-span-2" : undefined}
          />
        ))}
      </div>
      <PillButton type="submit">{CONTACT_FORM.submit}</PillButton>
      <SendNotice status={status} />
    </form>
  );
}

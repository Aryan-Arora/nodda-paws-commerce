"use client";
import { FormEvent, useRef, useState } from "react";
import { phonePattern, type Errors } from "@/lib/validation";
import { Field, focusFirstInvalid } from "./Field";

const empty = { name: "", phone: "", pet: "", note: "" };

export function EnquiryForm({ service }: { service: string }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const form = useRef<HTMLFormElement>(null);
  const id = service.toLowerCase().replace(/\s+/g, "-");

  function submit(event: FormEvent) {
    event.preventDefault();
    const found: Errors = {};
    if (values.name.trim().length < 2) found.name = "Enter your name.";
    if (!phonePattern.test(values.phone)) found.phone = "Enter a 10-digit mobile number.";
    if (!values.pet.trim()) found.pet = "Enter your pet’s name.";
    setErrors(found);
    if (Object.keys(found).length) focusFirstInvalid(form.current);
    else setSent(true);
  }

  if (sent)
    return (
      <div className="panel stack" role="status">
        <h2>Demo enquiry complete.</h2>
        <p>Nothing was sent to Nodda Paws and no booking was made. Please call to book.</p>
        <button
          className="button secondary"
          type="button"
          onClick={() => {
            setValues(empty);
            setSent(false);
          }}
        >
          Start again
        </button>
      </div>
    );

  const field = (key: "name" | "phone" | "pet", label: string, extra = {}) => (
    <Field
      id={`${id}-${key}`}
      label={label}
      error={errors[key]}
      value={values[key]}
      onChange={(event) => {
        const value =
          key === "phone" ? event.target.value.replace(/\D/g, "").slice(0, 10) : event.target.value;
        setValues((current) => ({ ...current, [key]: value }));
      }}
      {...extra}
    />
  );

  return (
    <form ref={form} className="panel stack" onSubmit={submit} noValidate>
      <h2>Try the {service.toLowerCase()} enquiry</h2>
      <p className="muted">A demo form: it does not reach the store.</p>
      {field("name", "Your name", { autoComplete: "name" })}
      {field("phone", "Mobile number", { inputMode: "numeric", autoComplete: "tel-national" })}
      {field("pet", "Pet’s name")}
      <div className="field">
        <label htmlFor={`${id}-note`}>Anything the team should know? (optional)</label>
        <textarea
          id={`${id}-note`}
          rows={4}
          value={values.note}
          onChange={(event) => setValues((current) => ({ ...current, note: event.target.value }))}
        />
      </div>
      <button className="button" type="submit">
        Send demo enquiry
      </button>
    </form>
  );
}

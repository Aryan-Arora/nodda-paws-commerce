"use client";
import { FormEvent, useState } from "react";
import { phonePattern } from "@/lib/config";
export function EnquiryForm({ service }: { service: string }) {
  const [name, setName] = useState(""),
    [phone, setPhone] = useState(""),
    [pet, setPet] = useState(""),
    [sent, setSent] = useState(false),
    [error, setError] = useState("");
  function submit(e: FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2 || !phonePattern.test(phone) || pet.trim().length < 1) {
      setError("Complete your name, a valid 10-digit mobile number and your pet’s name.");
      return;
    }
    setError("");
    setSent(true);
  }
  if (sent)
    return (
      <div className="panel" role="status">
        <h2>Demo enquiry received.</h2>
        <p>
          This success state is local only. It is not a confirmed booking and nothing has been sent
          to Nodda Paws.
        </p>
        <button className="button secondary" onClick={() => setSent(false)}>
          Send another demo
        </button>
      </div>
    );
  return (
    <form className="panel stack" onSubmit={submit} noValidate>
      <h2>Ask about {service}</h2>
      <div className="field">
        <label htmlFor={service + "-name"}>Your name</label>
        <input id={service + "-name"} value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={service + "-phone"}>Mobile number</label>
        <input
          id={service + "-phone"}
          inputMode="numeric"
          value={phone}
          onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
        />
      </div>
      <div className="field">
        <label htmlFor={service + "-pet"}>Pet’s name</label>
        <input id={service + "-pet"} value={pet} onChange={(e) => setPet(e.target.value)} />
      </div>
      <div className="field">
        <label htmlFor={service + "-note"}>Anything the team should know?</label>
        <textarea id={service + "-note"} rows={4} />
      </div>
      {error ? (
        <p className="field-error" role="alert">
          {error}
        </p>
      ) : null}
      <button className="button" type="submit">
        Send demo enquiry
      </button>
      <p className="muted">A live form will need an owner, privacy policy and response workflow.</p>
    </form>
  );
}

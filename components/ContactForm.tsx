"use client";
import type { FormEvent } from "react";
import { COURSES } from "../lib/courses";
import { SITE } from "../lib/site";

export default function ContactForm() {
  const send = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const msg = `Hello, my name is ${f.get("name")}. I would like to know about the ${f.get("course")} course. My number: ${f.get("phone")}. ${f.get("note")}`;
    window.open(`https://wa.me/${SITE.waNumber}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  };

  return (
    <form className="c-form" onSubmit={send}>
      <h2>Send an Enquiry</h2>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Mobile number<input name="phone" type="tel" required pattern="[0-9]{10}" maxLength={10} title="10 digit mobile number" autoComplete="tel" /></label>
      <label className="full">Course<select name="course">{COURSES.map(c => <option key={c.name}>{c.name}</option>)}</select></label>
      <label className="full">Message (optional)<textarea name="note" rows={4} /></label>
      <button className="btn lg full" type="submit">Send on WhatsApp</button>
    </form>
  );
}

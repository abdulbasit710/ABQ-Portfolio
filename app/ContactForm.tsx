'use client';

import { useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, ChevronDown, Mail, Phone, UserRound } from 'lucide-react';
import { profile, services } from '../content';
import './contact-form.css';

type Fields = { name: string; email: string; service: string; phone: string };
type Errors = Partial<Record<keyof Fields, string>>;

export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [draftOpened, setDraftOpened] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const fields: Fields = {
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      service: String(data.get('service') || ''),
      phone: String(data.get('phone') || '').trim(),
    };
    const issues: Errors = {};
    if (!fields.name) issues.name = 'Please enter your name.';
    if (!/^\S+@\S+\.\S+$/.test(fields.email)) issues.email = 'Please enter a valid email address.';
    if (!fields.service) issues.service = 'Please select a service.';
    if (!/^[+\d\s().-]+$/.test(fields.phone) || fields.phone.replace(/\D/g, '').length < 7 || fields.phone.replace(/\D/g, '').length > 15) {
      issues.phone = 'Please enter a valid contact number, including your country code.';
    }
    setErrors(issues);
    const firstError = Object.keys(issues)[0];
    if (firstError) {
      form.current?.querySelector<HTMLElement>(`[name="${firstError}"]`)?.focus();
      return;
    }
    const body = `Hello Basit,\n\nI am interested in ${fields.service}.\n\nName: ${fields.name}\nEmail: ${fields.email}\nContact number: ${fields.phone}\nService: ${fields.service}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(`${fields.service} enquiry from ${fields.name}`)}&body=${encodeURIComponent(body)}`;
    setDraftOpened(true);
  }

  return (
    <form ref={form} className="simple-contact-form" onSubmit={submit} noValidate>
      <div className="simple-contact-intro"><span className="eyebrow">LET’S CREATE SOMETHING GOOD</span><span className="simple-contact-spark" aria-hidden="true">✳</span></div>
      <h2>A good idea starts<br />with a <em>hello.</em></h2>
      <p className="simple-contact-description">Leave your details and choose the service you need.</p>
      <div className="simple-contact-fields">
        <label htmlFor="enquiry-name">Your name<span className="simple-contact-input"><UserRound size={18} aria-hidden="true" /><input id="enquiry-name" name="name" autoComplete="name" placeholder="Full name" required aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} /></span>{errors.name && <small className="simple-contact-error" id="name-error">{errors.name}</small>}</label>
        <label htmlFor="enquiry-email">Email address<span className="simple-contact-input"><Mail size={18} aria-hidden="true" /><input id="enquiry-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} /></span>{errors.email && <small className="simple-contact-error" id="email-error">{errors.email}</small>}</label>
        <label htmlFor="enquiry-service">Service you need<span className="simple-contact-input simple-contact-select"><select id="enquiry-service" name="service" defaultValue="" required aria-invalid={Boolean(errors.service)} aria-describedby={errors.service ? 'service-error' : undefined}><option value="" disabled>Select a service</option>{services.map(service => <option key={service.id} value={service.name}>{service.name}</option>)}</select><ChevronDown size={18} aria-hidden="true" /></span>{errors.service && <small className="simple-contact-error" id="service-error">{errors.service}</small>}</label>
        <label htmlFor="enquiry-phone">Contact number<span className="simple-contact-input"><Phone size={18} aria-hidden="true" /><input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" placeholder="+92 300 1234567" required aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? 'phone-error' : undefined} /></span>{errors.phone && <small className="simple-contact-error" id="phone-error">{errors.phone}</small>}</label>
      </div>
      <div className="simple-contact-submit"><p>Submitting opens your email app<br />with your enquiry ready to send.</p><button type="submit">{draftOpened ? 'Open enquiry again' : 'Submit enquiry'}<span><ArrowUpRight size={20} /></span></button></div>
      {draftOpened && <p role="status" className="simple-contact-feedback">Your email draft is ready. Send it from your email app to complete your enquiry. You can also email <a href={`mailto:${profile.email}`}>{profile.email}</a> directly.</p>}
    </form>
  );
}

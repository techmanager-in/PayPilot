'use client';

import * as React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils/cn';

const ENQUIRY_TYPES = [
  'I am an Employer',
  'I am a Job Seeker',
  'I am a Business Partner',
] as const;

export function ContactEnquiryForm() {
  const [enquiryType, setEnquiryType] =
    React.useState<(typeof ENQUIRY_TYPES)[number]>('I am an Employer');
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [message, setMessage] = React.useState('');
  const [consent, setConsent] = React.useState(false);
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    const portalHref =
      enquiryType === 'I am an Employer'
        ? '/register?role=employer'
        : enquiryType === 'I am a Job Seeker'
          ? '/register?role=employee'
          : '/about';

    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-8 text-center">
        <CheckCircle2
          className="mx-auto h-10 w-10 text-emerald-600"
          aria-hidden="true"
        />
        <h3 className="mt-3 text-xl font-bold text-[#0A2259]">
          Thank You, {name}!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Your enquiry ({enquiryType}) is ready. For fastest matching and live
          status tracking with our recruitment team, complete your registration
          on the portal below.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href={portalHref}
            className="inline-flex items-center gap-2 rounded-xl bg-[#0A2259] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#143782]"
          >
            <span>
              {enquiryType === 'I am an Employer'
                ? 'Continue to Employer Registration'
                : enquiryType === 'I am a Job Seeker'
                  ? 'Continue to CV Upload'
                  : 'Learn About People Pilot'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSubmitted(false)}
          >
            Send Another Note
          </Button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
    >
      <div>
        <span className="block text-sm font-semibold text-[#0A2259]">
          How can we help you?
        </span>
        <div
          className="mt-2.5 grid gap-2 sm:grid-cols-3"
          role="radiogroup"
          aria-label="Enquiry type"
        >
          {ENQUIRY_TYPES.map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setEnquiryType(type)}
              className={cn(
                'rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer',
                enquiryType === type
                  ? 'border-[#0A2259] bg-[#0A2259] text-white'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-blue-50'
              )}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact_name"
            className="block text-sm font-medium text-slate-700"
          >
            Full Name <span aria-hidden="true">*</span>
          </label>
          <Input
            id="contact_name"
            name="name"
            autoComplete="name"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact_phone"
            className="block text-sm font-medium text-slate-700"
          >
            Phone Number <span aria-hidden="true">*</span>
          </label>
          <Input
            id="contact_phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact_email"
          className="block text-sm font-medium text-slate-700"
        >
          Email Address <span aria-hidden="true">*</span>
        </label>
        <Input
          id="contact_email"
          name="email"
          type="email"
          autoComplete="email"
          spellCheck={false}
          required
          placeholder="you@company.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact_message"
          className="block text-sm font-medium text-slate-700"
        >
          Message / Hiring or Career Details <span aria-hidden="true">*</span>
        </label>
        <Textarea
          id="contact_message"
          name="message"
          rows={4}
          required
          placeholder="Share your role requirements, preferred city, or career background..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <div className="flex items-start gap-2.5">
        <input
          id="contact_consent"
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 accent-[#0A2259]"
        />
        <label htmlFor="contact_consent" className="text-xs text-slate-600">
          I agree to People Pilot&apos;s{' '}
          <Link
            href="/privacy"
            className="font-semibold text-[#0095EB] hover:underline"
          >
            Privacy &amp; Candidate Consent policy
          </Link>{' '}
          for reviewing and coordinating my enquiry.
        </label>
      </div>

      <Button
        type="submit"
        className="w-full bg-[#0A2259] py-2.5 hover:bg-[#143782]"
      >
        <span>Get in Touch</span>
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Button>
    </form>
  );
}

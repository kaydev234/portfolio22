import { FormEvent, useEffect, useState } from 'react';
import { Check, Copy, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  projectType: string;
  message: string;
  createdAt: string;
}

interface ContactSectionProps {
  prefillType?: string;
  prefillNote?: string;
}

const PROJECT_TYPES = ['Product Design', 'Engineering', 'Design Systems', 'Advisory & Audit'];
const STORAGE_KEY = 'portfolio_inquiries_v1';

export function ContactSection({ prefillType, prefillNote }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [projectType, setProjectType] = useState(PROJECT_TYPES[0]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<ContactInquiry | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefillType && PROJECT_TYPES.includes(prefillType)) {
      setProjectType(prefillType);
    }
    if (prefillNote) {
      setMessage(prefillNote);
      setSubmitted(null);
    }
  }, [prefillType, prefillNote]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and project summary.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      projectType,
      message: trimmedMessage,
      createdAt: new Date().toISOString(),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: ContactInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([inquiry, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }

    setError('');
    setSubmitted(inquiry);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section
      id="contact"
      className="border-t border-zinc-200 bg-zinc-50/70 dark:border-zinc-800 dark:bg-zinc-950/60"
    >
      <div className="mx-auto max-w-6xl scroll-mt-20 px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Details */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
                Contact · {PROFILE.availability}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-zinc-950 md:text-4xl dark:text-zinc-50">
                Let’s talk about your next product.
              </h2>
              <p className="mt-4 max-w-[42ch] text-sm leading-[1.7] text-zinc-600 dark:text-zinc-300">
                Share a brief note on your timeline, goals, and what you are building. I respond to
                most project inquiries within two business days.
              </p>

              <div className="mt-8 border-t border-zinc-200 pt-6 dark:border-zinc-800">
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">Direct email</span>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="font-display text-lg font-semibold text-zinc-950 transition-colors hover:text-blue-700 dark:text-zinc-50 dark:hover:text-blue-400"
                  >
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-100 whitespace-nowrap shrink-0 cursor-pointer dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-blue-700 dark:text-blue-400" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-10 text-xs text-zinc-500 dark:text-zinc-400">
              <span>Based in {PROFILE.location}</span>
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              <span>Working across Europe &amp; North America</span>
            </div>
          </div>

          {/* Right Column: Working Inquiry Form */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 sm:p-8 lg:col-span-7 dark:border-zinc-800 dark:bg-[#0D0D0F]">
            {submitted ? (
              <div className="flex min-h-[320px] flex-col justify-center">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-400">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  Inquiry received, {submitted.name}.
                </h3>
                <p className="mt-2 max-w-[46ch] text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">
                  Your {submitted.projectType.toLowerCase()} note has been saved locally in this
                  browser preview. I will follow up at{' '}
                  <span className="font-medium text-zinc-950 dark:text-zinc-100">
                    {submitted.email}
                  </span>{' '}
                  with proposed times to chat.
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-100 cursor-pointer dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      required
                      className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-blue-400"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      required
                      className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-blue-400"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Project focus
                  </label>
                  <select
                    id="contact-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="mt-2 h-11 w-full rounded-lg border border-zinc-300 bg-white px-3.5 text-sm text-zinc-950 transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:focus:border-blue-400"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-zinc-800 dark:text-zinc-200"
                  >
                    Project brief
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell me about the product, timeline, and goals..."
                    required
                    className="mt-2 w-full resize-y rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 transition-colors focus:border-blue-600 dark:border-zinc-700 dark:bg-zinc-950 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-blue-400"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-400">
                    {error}
                  </p>
                )}

                <div className="pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 text-sm font-medium text-white transition-colors hover:bg-blue-800 sm:w-auto cursor-pointer dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    <span>Send inquiry</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

import { useState, type FormEvent } from 'react';
import { Linkedin, Github, Mail, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { useContent } from '@/context/ContentContext';
import SectionHeading from '@/components/SectionHeading';

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function Contact() {
  const { settings } = useContent();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

  function validate(): boolean {
    const errors: Record<string, string> = {};
    if (name.trim().length < 2) errors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Please enter a valid email address.';
    if (message.trim().length < 10) errors.message = 'Please enter a message of at least 10 characters.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    setErrorMsg('');
    const { error } = await supabase.from('contact_messages').insert({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    });
    if (error) {
      setErrorMsg('Your message could not be sent right now. Please try again, or reach out via LinkedIn.');
      setStatus('error');
      return;
    }
    setStatus('success');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  }

  const inputClass = (hasError: boolean) =>
    `w-full rounded-md border bg-white px-4 py-2.5 text-sm text-brand-chocolate placeholder:text-brand-rich/40 focus:outline-none focus-visible:ring-2 ${
      hasError
        ? 'border-red-600 focus-visible:ring-red-600'
        : 'border-brand-chocolate/20 focus-visible:ring-brand-goldmetal'
    }`;

  return (
    <div className="py-12 lg:py-16">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact"
          title="Get in Touch"
          description="Open to analytical opportunities, research collaboration, and questions about any work on this site."
        />

        <div className="mx-auto grid max-w-4xl gap-10 lg:grid-cols-[1.3fr_1fr]">
          <div className="card p-8">
            {status === 'success' ? (
              <div className="flex flex-col items-center py-10 text-center" role="status">
                <CheckCircle2 className="mb-4 h-12 w-12 text-green-700" aria-hidden="true" />
                <h3 className="font-serif text-xl font-semibold text-brand-chocolate">Message sent</h3>
                <p className="mt-2 max-w-sm text-sm text-brand-rich">
                  Thank you for reaching out. Your message has been received and a reply will follow where appropriate.
                </p>
                <button type="button" onClick={() => setStatus('idle')} className="btn-outline mt-6">
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                {status === 'error' && (
                  <div className="mb-5 flex items-start gap-2 rounded-md border border-red-600/30 bg-red-50 p-3 text-sm text-red-800" role="alert">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    {errorMsg}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-brand-chocolate">
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className={inputClass(!!fieldErrors.name)}
                      aria-invalid={!!fieldErrors.name}
                      aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                      autoComplete="name"
                      required
                    />
                    {fieldErrors.name && (
                      <p id="contact-name-error" className="mt-1 text-xs text-red-700">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-brand-chocolate">
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={inputClass(!!fieldErrors.email)}
                      aria-invalid={!!fieldErrors.email}
                      aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                      autoComplete="email"
                      required
                    />
                    {fieldErrors.email && (
                      <p id="contact-email-error" className="mt-1 text-xs text-red-700">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-subject" className="mb-1.5 block text-sm font-medium text-brand-chocolate">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className={inputClass(false)}
                  />
                </div>

                <div className="mt-4">
                  <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-brand-chocolate">
                    Message <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={inputClass(!!fieldErrors.message)}
                    aria-invalid={!!fieldErrors.message}
                    aria-describedby={fieldErrors.message ? 'contact-message-error' : undefined}
                    required
                  />
                  {fieldErrors.message && (
                    <p id="contact-message-error" className="mt-1 text-xs text-red-700">{fieldErrors.message}</p>
                  )}
                </div>

                <button type="submit" className="btn-primary mt-6 w-full sm:w-auto" disabled={status === 'sending'}>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {status === 'sending' ? 'Sending…' : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="card p-6">
              <h3 className="font-serif text-lg font-semibold text-brand-chocolate">Direct profiles</h3>
              <ul className="mt-4 space-y-3 text-sm">
                {settings?.linkedin_url && (
                  <li>
                    <a href={settings.linkedin_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-brand-chocolate hover:text-brand-goldmetal">
                      <Linkedin className="h-4 w-4 text-brand-goldmetal" aria-hidden="true" />
                      LinkedIn profile
                    </a>
                  </li>
                )}
                {settings?.github_url && (
                  <li>
                    <a href={settings.github_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-medium text-brand-chocolate hover:text-brand-goldmetal">
                      <Github className="h-4 w-4 text-brand-goldmetal" aria-hidden="true" />
                      GitHub profile
                    </a>
                  </li>
                )}
                <li className="flex items-center gap-2 text-brand-rich/80">
                  <Mail className="h-4 w-4 text-brand-goldmetal" aria-hidden="true" />
                  {settings?.email || 'Email address to be added.'}
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-brand-goldmetal/30 bg-brand-cream/60 p-6">
              <h3 className="font-serif text-base font-semibold text-brand-chocolate">What happens next</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-rich">
                Messages sent here are stored securely and reviewed directly — only the site owner can read them. Expect
                a considered reply rather than an automated one.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

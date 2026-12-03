import React, { useState } from 'react';
import { PageRoute } from '../types';
import {
  Mail,
  Send,
  Store,
  AlertTriangle,
  MessageSquare,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Info,
} from 'lucide-react';

interface ContactPageProps {
  onNavigate: (page: PageRoute) => void;
}

type SubmitStatus = 'idle' | 'success' | 'error';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [emailInvalid, setEmailInvalid] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage('');
    setEmailInvalid(false);

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setErrorMessage('Please fill in all fields using sample details to preview the demo confirmation.');
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      setStatus('error');
      setEmailInvalid(true);
      setErrorMessage('Please enter a valid sample email format (for example, demo@example.com).');
      return;
    }

    // Demo mode only: clear inputs immediately and do not send, store, or share any data.
    setName('');
    setEmail('');
    setMessage('');
    setStatus('success');
  };

  const contactReasons = [
    {
      icon: Store,
      title: 'Suggest a Store',
      description:
        'Know an Adelaide op shop, vintage boutique, or preloved market we should feature in the directory? Let us know its name and suburb.',
    },
    {
      icon: AlertTriangle,
      title: 'Report Outdated Info',
      description:
        'Spotted changed opening hours, a closed location, or an updated Instagram handle or website link? Help us keep listings accurate.',
    },
    {
      icon: MessageSquare,
      title: 'Share Feedback',
      description:
        'Have ideas for new style filters, thrift guides, or ways to make comparing second-hand clothing stores easier for students?',
    },
    {
      icon: HelpCircle,
      title: 'Ask Questions',
      description:
        'Curious about our Master’s Digital Marketing project, sustainable fashion tips, or how Thrift Trail Adelaide works?',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Header & Breadcrumb */}
      <div className="border-b border-[#E8DFD5] pb-8 max-w-3xl">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#7A7167] mb-2 font-medium">
          <button
            onClick={() => onNavigate('home')}
            className="hover:text-[#213B24] transition-colors cursor-pointer"
          >
            Home
          </button>
          <span aria-hidden="true">/</span>
          <span className="text-[#213B24]">Contact</span>
        </nav>
        <h1 className="font-editorial text-3xl sm:text-5xl font-bold text-[#213B24] tracking-tight leading-tight">
          Contact Thrift Trail Adelaide
        </h1>
        <p className="text-sm sm:text-base text-[#585047] mt-3 leading-relaxed">
          This page demonstrates how visitors could suggest Adelaide op shops, report outdated store details, or share feedback. Because this is a student prototype, the form runs in demonstration mode only—please do not enter real personal information.
        </p>
      </div>

      {/* Main Content: 2-Column Responsive Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Column: Why Reach Out */}
        <section className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-xs font-semibold text-[#2F5233] uppercase tracking-wider block">
              How We Can Help
            </span>
            <h2 className="font-editorial text-2xl sm:text-3xl font-bold text-[#213B24]">
              Ways to get in touch
            </h2>
            <p className="text-xs sm:text-sm text-[#585047] leading-relaxed">
              Thrift Trail Adelaide is designed to make second-hand shopping simpler across Adelaide. This demo contact page illustrates how visitors could reach out to:
            </p>
          </div>

          <div className="space-y-4">
            {contactReasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <div
                  key={reason.title}
                  className="bg-white p-5 rounded-lg border border-[#E8DFD5] flex items-start gap-4"
                >
                  <div className="w-9 h-9 rounded-md bg-[#EBF2EC] text-[#2F5233] flex items-center justify-center shrink-0">
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-editorial text-base font-bold text-[#213B24]">
                      {reason.title}
                    </h3>
                    <p className="text-xs text-[#585047] leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Right Column: Contact Form */}
        <section className="lg:col-span-7 bg-white rounded-xl border border-[#E8DFD5] p-6 sm:p-8 shadow-xs space-y-6">
          <div className="flex items-center gap-3 border-b border-[#F4EFEA] pb-5">
            <div className="w-10 h-10 rounded-full bg-[#EBF2EC] text-[#2F5233] flex items-center justify-center shrink-0">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-[#213B24]">
                Send a Message <span className="text-sm font-sans font-medium text-[#7A7167]">(Demo Only)</span>
              </h2>
              <p className="text-xs text-[#585047]">
                Preview how the contact form works using sample details only.
              </p>
            </div>
          </div>

          {/* Demo Notice — Do Not Enter Real Personal Information */}
          <div className="p-4 bg-[#FAF7F2] border border-[#E8DFD5] rounded-lg flex items-start gap-3 text-xs text-[#213B24]">
            <Info className="w-4.5 h-4.5 text-[#C06443] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-semibold">Demonstration Only — Do Not Enter Real Personal Information</p>
              <p className="text-[#585047] leading-relaxed">
                This form is a static prototype demonstration and does not send, store, or share any information. Please do not enter your real name, real email address, or other personal details—use sample text instead.
              </p>
            </div>
          </div>

          {/* Demo Confirmation Banner */}
          {status === 'success' && (
            <div
              role="status"
              className="p-4 bg-[#EBF2EC] border border-[#2F5233]/30 rounded-lg flex items-start gap-3 text-xs sm:text-sm text-[#213B24]"
            >
              <CheckCircle2 className="w-5 h-5 text-[#2F5233] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">Demo confirmation: Form submitted (no data sent)</p>
                <p className="text-xs text-[#585047] leading-relaxed">
                  This is a demonstration preview only. Your sample entry was not sent, stored, or shared anywhere.
                </p>
              </div>
            </div>
          )}

          {/* Validation Error Banner */}
          {status === 'error' && errorMessage && (
            <div
              role="alert"
              className="p-4 bg-[#FAF7F2] border border-[#C06443]/40 rounded-lg flex items-start gap-3 text-xs sm:text-sm text-[#213B24]"
            >
              <AlertCircle className="w-5 h-5 text-[#C06443] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="font-semibold">Please check the form fields</p>
                <p className="text-xs text-[#585047] leading-relaxed">{errorMessage}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="contact-name" className="block text-xs font-semibold text-[#213B24]">
                Sample Name <span className="text-[#C06443]">*</span>
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="off"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (status === 'success') setStatus('idle');
                }}
                placeholder="e.g. Alex Taylor (do not use your real name)"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD5] rounded-md text-[#213B24] placeholder:text-[#7A7167] focus:outline-none focus:ring-2 focus:ring-[#2F5233]/30 focus:border-[#2F5233]"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#213B24]">
                Sample Email <span className="text-[#C06443]">*</span>
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="off"
                aria-invalid={emailInvalid}
                aria-describedby={emailInvalid ? 'contact-email-error' : undefined}
                value={email}
                onChange={(e) => {
                  const nextVal = e.target.value;
                  setEmail(nextVal);
                  if (emailInvalid && EMAIL_REGEX.test(nextVal.trim())) {
                    setEmailInvalid(false);
                  }
                  if (status === 'success' || status === 'error') {
                    setStatus('idle');
                    setErrorMessage('');
                  }
                }}
                placeholder="demo@example.com (do not use your real email)"
                className={`w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border rounded-md text-[#213B24] placeholder:text-[#7A7167] focus:outline-none focus:ring-2 ${
                  emailInvalid
                    ? 'border-[#C06443] focus:ring-[#C06443]/30 focus:border-[#C06443]'
                    : 'border-[#E8DFD5] focus:ring-[#2F5233]/30 focus:border-[#2F5233]'
                }`}
              />
              {emailInvalid && (
                <p id="contact-email-error" className="text-xs text-[#C06443]">
                  Please enter a valid sample email format (for example, demo@example.com).
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="block text-xs font-semibold text-[#213B24]">
                Sample Message <span className="text-[#C06443]">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (status === 'success') setStatus('idle');
                }}
                placeholder="Enter a sample note for demonstration only (please do not enter real personal information)..."
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F2] border border-[#E8DFD5] rounded-md text-[#213B24] placeholder:text-[#7A7167] focus:outline-none focus:ring-2 focus:ring-[#2F5233]/30 focus:border-[#2F5233] resize-y"
              />
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[11px] text-[#7A7167]">
                Demo mode only: nothing you type here is sent, stored, or shared. Do not enter real personal details.
              </p>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-xs sm:text-sm font-semibold text-white bg-[#2F5233] hover:bg-[#213B24] transition-colors rounded-md shadow-xs cursor-pointer whitespace-nowrap w-full sm:w-auto"
              >
                <Send className="w-4 h-4" />
                <span>Submit Demo Message</span>
              </button>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, MessageSquare, CheckCircle2, Sparkles, MapPin } from 'lucide-react';
import { profileInfo, contactReasons } from '../data';

const REASONS: string[] = [...contactReasons];

interface ContactProps {
  initialReason?: string;
}

export const Contact: React.FC<ContactProps> = ({ initialReason }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    reason: initialReason || REASONS[0],
    problemToSolve: '',
    proposedIdea: '',
    message: '',
  });

  const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
  const [submissionFeedback, setSubmissionFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialReason) {
      setFormData((prev) => ({ ...prev, reason: initialReason }));
    }
  }, [initialReason]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const errors: { [key: string]: string } = {};
    if (!formData.name.trim()) errors.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errors.email = 'Please provide an email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) errors.message = 'Please include a message or inquiry.';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const isPartnershipRelated =
    formData.reason === REASONS[0] || formData.reason === REASONS[1] || formData.reason === REASONS[2];

  const buildPayloadText = () => {
    let payload = `Name: ${formData.name}\nEmail: ${formData.email}\nReason: ${formData.reason}\n`;
    if (formData.problemToSolve.trim()) {
      payload += `Problem to Solve: ${formData.problemToSolve}\n`;
    }
    if (formData.proposedIdea.trim()) {
      payload += `Proposed Solution / Partnership Angle: ${formData.proposedIdea}\n`;
    }
    payload += `\nMessage:\n${formData.message}\n`;
    return payload;
  };

  const handleSendViaEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    const subject = encodeURIComponent(`[Vyraxon Inquiry] ${formData.reason} from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Bharath,\n\n` +
        `I am reaching out regarding: ${formData.reason}.\n\n` +
        buildPayloadText() +
        `\n---\nSent via Bharath S — Founder @ Vyraxon`
    );

    const mailtoUrl = `mailto:${profileInfo.email}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      window.location.href = mailtoUrl;
      setIsSubmitting(false);
      setSubmissionFeedback({
        type: 'success',
        message:
          'Opening your default email client with your formatted message. If it did not open automatically, email directly at ' +
          profileInfo.email,
      });
    }, 400);
  };

  const handleSendViaWhatsApp = () => {
    if (!validate()) return;

    setIsSubmitting(true);
    const message = encodeURIComponent(
      `*New Vyraxon Inquiry*\n\n` +
        `*Name:* ${formData.name}\n` +
        `*Email:* ${formData.email}\n` +
        `*Topic:* ${formData.reason}\n` +
        (formData.problemToSolve ? `*Problem Context:* ${formData.problemToSolve}\n` : '') +
        (formData.proposedIdea ? `*Partnership Angle:* ${formData.proposedIdea}\n` : '') +
        `\n*Message:*\n${formData.message}`
    );

    const waUrl = `https://wa.me/916379639596?text=${message}`;

    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitting(false);
      setSubmissionFeedback({
        type: 'success',
        message: 'Redirecting to WhatsApp with your pre-filled inquiry. Thank you!',
      });
    }, 400);
  };

  const channels = [
    {
      label: 'DIRECT EMAIL',
      value: profileInfo.email,
      href: `mailto:${profileInfo.email}`,
      external: false,
      icon: <Mail size={18} />,
      color: 'var(--accent-cyan)',
      bg: 'rgba(6, 182, 212, 0.1)',
      labelColor: 'var(--accent-cyan-bright)',
    },
    {
      label: 'PHONE / WHATSAPP',
      value: profileInfo.phone,
      href: profileInfo.whatsAppUrl,
      external: true,
      icon: <MessageSquare size={18} />,
      color: 'var(--accent-emerald)',
      bg: 'rgba(16, 185, 129, 0.1)',
      labelColor: 'var(--status-emerald-text)',
    },
    {
      label: 'LINKEDIN PROFILE',
      value: profileInfo.linkedIn,
      href: profileInfo.linkedInUrl,
      external: true,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      ),
      color: 'var(--accent-blue)',
      bg: 'rgba(59, 130, 246, 0.1)',
      labelColor: 'var(--status-blue-text)',
    },
    {
      label: 'GITHUB REPOSITORIES',
      value: profileInfo.github,
      href: profileInfo.githubUrl,
      external: true,
      icon: (
        <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
          <path d="M9 18c-4.51 2-5-2-7-2" />
        </svg>
      ),
      color: 'var(--accent-violet)',
      bg: 'rgba(139, 92, 246, 0.1)',
      labelColor: 'var(--status-violet-text)',
    },
  ];

  return (
    <section id="contact" className="position-relative">
      <div className="container">
        {/* Section Header */}
        <div className="section-heading-wrapper">
          <span className="section-label">// 07 &bull; Direct Connection</span>
          <h2 className="section-heading">Let's Connect &amp; Collaborate</h2>
          <p className="section-subheading">
            Build an AI or SaaS product with Vyraxon, explore an enterprise partnership, discuss an investment, or
            book a general tech consultation.
          </p>
        </div>

        <div className="row g-4 g-lg-5">
          {/* Direct Communication Channels */}
          <div className="col-lg-5" style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="d-flex flex-column gap-3"
            >
              <div className="card-futuristic p-4">
                <span className="section-label mb-2">// Direct Channels</span>
                <h3 className="h5 fw-bold mb-3">Verified Contact Information</h3>
                <p className="small mb-4" style={{ lineHeight: '1.6' }}>
                  I respond promptly to emails, LinkedIn messages, and WhatsApp conversations. Reach out directly
                  through any channel below.
                </p>

                <div className="d-flex flex-column gap-2">
                  {channels.map((ch) => (
                    <a
                      key={ch.label}
                      href={ch.href}
                      {...(ch.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="p-3 rounded-3 d-flex align-items-center gap-3 text-decoration-none"
                      style={{
                        background: 'var(--bg-inset)',
                        border: '1px solid var(--border-subtle)',
                        transition: 'border-color 0.2s ease',
                        minHeight: '60px',
                      }}
                    >
                      <div
                        className="d-flex align-items-center justify-content-center rounded-circle flex-shrink-0"
                        style={{ width: '40px', height: '40px', background: ch.bg, color: ch.color }}
                      >
                        {ch.icon}
                      </div>
                      <div className="overflow-hidden">
                        <div
                          className="font-monospace small"
                          style={{ fontSize: '0.7rem', color: ch.labelColor, fontWeight: 600 }}
                        >
                          {ch.label}
                        </div>
                        <div
                          className="fw-semibold text-truncate text-heading"
                          style={{ fontSize: '0.9rem' }}
                        >
                          {ch.value}
                        </div>
                      </div>
                    </a>
                  ))}
                </div>

                <div
                  className="d-flex align-items-center gap-2 mt-4 pt-3 border-top"
                  style={{ borderColor: 'var(--border-subtle) !important' }}
                >
                  <MapPin size={16} style={{ color: 'var(--accent-cyan)' }} />
                  <span className="small" style={{ color: 'var(--text-secondary)' }}>
                    {profileInfo.location}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Structured Inquiry Form */}
          <div className="col-lg-7" style={{ minWidth: 0 }}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="card-futuristic p-4 p-md-5"
            >
              <div className="d-flex align-items-center justify-content-between flex-wrap gap-2 mb-3">
                <span className="section-label mb-0">// Structured Inquiry</span>
                <span className="small font-monospace" style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
                  Direct Email &amp; WhatsApp Integration
                </span>
              </div>

              <h3 className="h5 fw-bold mb-2">Send A Message or Pitch a Partnership</h3>
              <p className="small mb-4" style={{ color: 'var(--text-secondary)' }}>
                Submissions format a complete inquiry package that you can send directly via pre-filled email or
                instant WhatsApp.
              </p>

              <form onSubmit={handleSendViaEmail} noValidate>
                <div className="row g-3 mb-3">
                  <div className="col-md-6" style={{ minWidth: 0 }}>
                    <label htmlFor="contact-name" className="form-label-futuristic">
                      Your Full Name <span className="text-danger">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Jane Doe"
                      className={`form-control form-input-futuristic ${formErrors.name ? 'is-invalid' : ''}`}
                    />
                    {formErrors.name && <div className="small text-danger mt-1">{formErrors.name}</div>}
                  </div>

                  <div className="col-md-6" style={{ minWidth: 0 }}>
                    <label htmlFor="contact-email" className="form-label-futuristic">
                      Your Email Address <span className="text-danger">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="jane@company.com"
                      className={`form-control form-input-futuristic ${formErrors.email ? 'is-invalid' : ''}`}
                    />
                    {formErrors.email && <div className="small text-danger mt-1">{formErrors.email}</div>}
                  </div>
                </div>

                <div className="mb-3">
                  <label htmlFor="contact-reason" className="form-label-futuristic">
                    Reason for Contacting <span className="text-danger">*</span>
                  </label>
                  <select
                    id="contact-reason"
                    name="reason"
                    value={formData.reason}
                    onChange={handleInputChange}
                    className="form-select form-input-futuristic"
                  >
                    {REASONS.map((reason) => (
                      <option
                        key={reason}
                        value={reason}
                        style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}
                      >
                        {reason}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Optional Partnership Context Fields */}
                <AnimatePresence>
                  {isPartnershipRelated && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div
                        className="p-3 rounded-3 mb-3"
                        style={{
                          background: 'rgba(6, 182, 212, 0.04)',
                          border: '1px dashed rgba(6, 182, 212, 0.3)',
                        }}
                      >
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Sparkles size={14} style={{ color: 'var(--accent-cyan)' }} />
                          <span
                            className="font-monospace small fw-bold text-uppercase"
                            style={{ color: 'var(--accent-cyan-bright)' }}
                          >
                            Product &amp; Partnership Details (Optional)
                          </span>
                        </div>

                        <div className="mb-2">
                          <label htmlFor="problem-to-solve" className="form-label-futuristic" style={{ fontSize: '0.74rem' }}>
                            What problem are you looking to solve?
                          </label>
                          <input
                            type="text"
                            id="problem-to-solve"
                            name="problemToSolve"
                            value={formData.problemToSolve}
                            onChange={handleInputChange}
                            placeholder="e.g., Automating supervision, candidate screening, fuel telemetry"
                            className="form-control form-input-futuristic"
                          />
                        </div>

                        <div>
                          <label htmlFor="proposed-idea" className="form-label-futuristic" style={{ fontSize: '0.74rem' }}>
                            Proposed Solution, Budget or Partnership Angle
                          </label>
                          <input
                            type="text"
                            id="proposed-idea"
                            name="proposedIdea"
                            value={formData.proposedIdea}
                            onChange={handleInputChange}
                            placeholder="e.g., SaaS pilot, enterprise integration, joint R&D"
                            className="form-control form-input-futuristic"
                          />
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mb-4">
                  <label htmlFor="contact-message" className="form-label-futuristic">
                    Your Message <span className="text-danger">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Share what you have in mind..."
                    className={`form-control form-input-futuristic ${formErrors.message ? 'is-invalid' : ''}`}
                    style={{ resize: 'vertical' }}
                  />
                  {formErrors.message && <div className="small text-danger mt-1">{formErrors.message}</div>}
                </div>

                {/* Feedback Alert */}
                {submissionFeedback && (
                  <div
                    className="d-flex align-items-start gap-2 mb-3 p-3 rounded-3"
                    role="status"
                    style={{
                      background: 'rgba(6, 182, 212, 0.1)',
                      border: '1px solid var(--accent-cyan)',
                      color: 'var(--text-primary)',
                      fontSize: '0.88rem',
                    }}
                  >
                    <CheckCircle2 size={18} className="flex-shrink-0 mt-1" style={{ color: 'var(--accent-cyan)' }} />
                    <div>{submissionFeedback.message}</div>
                  </div>
                )}

                {/* Dual Action Buttons */}
                <div className="d-flex flex-column flex-sm-row gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-futuristic btn-futuristic-primary flex-grow-1"
                  >
                    <Mail size={16} />
                    <span>Send via Email Client</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleSendViaWhatsApp}
                    disabled={isSubmitting}
                    className="btn-futuristic btn-futuristic-secondary flex-grow-1"
                  >
                    <MessageSquare size={16} />
                    <span>Send via WhatsApp</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

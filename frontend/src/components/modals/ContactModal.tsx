import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { ServiceItem } from "../../types/portfolio";
import { submitContactInquiry } from "../../api/client";

interface ContactModalProps {
  open: boolean;
  services: ServiceItem[];
  preselectedTopic?: string;
  ownerEmail: string;
  onClose: () => void;
}

export function ContactModal({
  open,
  services,
  preselectedTopic,
  ownerEmail,
  onClose
}: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState(
    preselectedTopic || "Generative AI, LLMs & RAG Systems"
  );
  const [budget, setBudget] = useState("$3,500 – $7,500");
  const [timeline, setTimeline] = useState("4–6 Weeks");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedTopic) {
      setService(preselectedTopic);
    }
  }, [preselectedTopic]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await submitContactInquiry({
        name,
        email,
        service,
        budget,
        timeline,
        message,
        website
      });
      setSubmittedId(res.inquiry.id);
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not submit your inquiry.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setSubmittedId(null);
    setError(null);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
      onClick={resetAndClose}
    >
      <div className="modal-panel modal-contact" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <span className="mono-tag">DIRECT INQUIRY // BACKEND CONNECTED</span>
          <button
            type="button"
            className="circle-icon-btn dark-surface"
            onClick={resetAndClose}
            aria-label="Close contact dialog"
          >
            <X size={16} />
          </button>
        </div>

        <h2 id="contact-modal-title" className="modal-heading">
          START A PROJECT
        </h2>
        <p className="modal-subcopy">
          Share your timeline and goals below, or write directly to{" "}
          <a href={`mailto:${ownerEmail}`} className="inline-link">
            {ownerEmail}
          </a>
          .
        </p>

        {submittedId ? (
          <div className="contact-success-box">
            <CheckCircle2 size={32} />
            <h3>INQUIRY RECEIVED</h3>
            <p>
              Reference ID <span className="mono-tag">{submittedId}</span> has been logged. I will
              follow up within 24–48 hours.
            </p>
            <button type="button" className="pill-btn pill-btn-light" onClick={resetAndClose}>
              RETURN TO PORTFOLIO
            </button>
          </div>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            {/* Honeypot anti-spam field */}
            <input
              type="text"
              name="website"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              className="sr-only-honeypot"
              aria-hidden="true"
            />

            <div className="form-row-2">
              <label className="form-field">
                <span className="mono-tag">YOUR NAME *</span>
                <input
                  type="text"
                  required
                  minLength={2}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Mercer"
                />
              </label>

              <label className="form-field">
                <span className="mono-tag">EMAIL ADDRESS *</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="alex@studio.com"
                />
              </label>
            </div>

            <div className="form-row-3">
              <label className="form-field">
                <span className="mono-tag">FOCUS / SERVICE</span>
                <select value={service} onChange={(e) => setService(e.target.value)}>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="Custom Collaboration">Custom Collaboration</option>
                </select>
              </label>

              <label className="form-field">
                <span className="mono-tag">ESTIMATED BUDGET</span>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  <option value="$2,500 – $3,500">$2,500 – $3,500</option>
                  <option value="$3,500 – $7,500">$3,500 – $7,500</option>
                  <option value="$7,500 – $15,000+">$7,500 – $15,000+</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </label>

              <label className="form-field">
                <span className="mono-tag">TIMELINE</span>
                <select value={timeline} onChange={(e) => setTimeline(e.target.value)}>
                  <option value="2–4 Weeks">2–4 Weeks</option>
                  <option value="4–6 Weeks">4–6 Weeks</option>
                  <option value="2+ Months">2+ Months</option>
                  <option value="Flexible">Flexible</option>
                </select>
              </label>
            </div>

            <label className="form-field">
              <span className="mono-tag">PROJECT BRIEF *</span>
              <textarea
                required
                minLength={10}
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me about the brand, target launch date, and key interactive goals..."
              />
            </label>

            {error && <div className="form-error-banner">{error}</div>}

            <div className="form-submit-row">
              <button
                type="submit"
                className="pill-btn pill-btn-light"
                disabled={submitting}
              >
                <span>{submitting ? "SENDING..." : "SEND INQUIRY"}</span>
                <ArrowUpRight size={15} />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

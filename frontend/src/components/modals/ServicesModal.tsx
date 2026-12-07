import { useEffect } from "react";
import { ArrowUpRight, Check, X } from "lucide-react";
import type { ServiceItem } from "../../types/portfolio";

interface ServicesModalProps {
  open: boolean;
  services: ServiceItem[];
  onClose: () => void;
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesModal({
  open,
  services,
  onClose,
  onSelectService
}: ServicesModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="services-modal-title"
      onClick={onClose}
    >
      <div className="modal-panel modal-services" onClick={(e) => e.stopPropagation()}>
        <div className="modal-top-bar">
          <span className="mono-tag">CAPABILITIES &amp; ENGAGEMENT MODELS</span>
          <button
            type="button"
            className="circle-icon-btn dark-surface"
            onClick={onClose}
            aria-label="Close services modal"
          >
            <X size={16} />
          </button>
        </div>

        <h2 id="services-modal-title" className="modal-heading">
          SERVICES &amp; SCOPE
        </h2>
        <p className="modal-subcopy">
          Structured sprints for flagship editorial websites, custom WebGL shaders, and full-stack
          TypeScript applications.
        </p>

        <div className="services-grid">
          {services.map((service) => (
            <article key={service.id} className="service-card">
              <div className="service-card-head">
                <span className="mono-tag">NO. {service.code}</span>
                <span className="mono-muted">{service.timeline}</span>
              </div>
              <h3 className="service-card-title">{service.title}</h3>
              <div className="service-card-price">{service.investment}</div>
              <p className="service-card-desc">{service.description}</p>

              <ul className="service-deliverables">
                {service.deliverables.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className="pill-btn pill-btn-light service-cta"
                onClick={() => onSelectService(service.title)}
              >
                <span>INQUIRE ABOUT THIS</span>
                <ArrowUpRight size={14} />
              </button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

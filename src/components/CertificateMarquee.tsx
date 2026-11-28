import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { certificates } from "../data/certificates";
import type { Certificate } from "../data/certificates";
import { CertificateArtwork } from "./CertificateArtwork";
import { CertificateModal } from "./CertificateModal";

function CertificateCard({
  certificate,
  interactive,
  onSelect,
}: {
  certificate: Certificate;
  interactive: boolean;
  onSelect: (certificate: Certificate, trigger: HTMLElement) => void;
}) {
  const contents = (
    <>
      <CertificateArtwork certificate={certificate} className="certificate-image" />
      <span className="certificate-copy">
        <span className="certificate-title">{certificate.title}</span>
        {certificate.issuer && (
          <span className="certificate-issuer">{certificate.issuer}</span>
        )}
      </span>
      {certificate.link && <ArrowUpRight size={16} aria-hidden="true" />}
    </>
  );

  if (!interactive) {
    return <div className="certificate-card">{contents}</div>;
  }

  if (certificate.link) {
    return (
      <a
        className="certificate-card"
        href={certificate.link}
        target="_blank"
        rel="noreferrer"
      >
        {contents}
      </a>
    );
  }

  return (
    <button
      className="certificate-card certificate-card-trigger"
      type="button"
      aria-label={`View ${certificate.title}`}
      onClick={(event) => onSelect(certificate, event.currentTarget)}
    >
      {contents}
    </button>
  );
}

export function CertificateMarquee() {
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const selectCertificate = (certificate: Certificate, trigger: HTMLElement) => {
    triggerRef.current = trigger;
    setSelectedCertificate(certificate);
  };

  return (
    <>
      <div className="marquee" aria-label="Certificates">
        {["left", "right"].map((direction) => (
          <div className={`marquee-row marquee-row-${direction}`} key={direction}>
            <div className="marquee-track">
              {[0, 1].map((group) => (
                <div
                  className="marquee-group"
                  key={group}
                  aria-hidden={group === 1 ? "true" : undefined}
                >
                  {certificates.map((certificate, index) => (
                    <CertificateCard
                      certificate={certificate}
                      interactive={group === 0}
                      onSelect={selectCertificate}
                      key={`${certificate.title}-${index}`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {selectedCertificate && (
        <CertificateModal
          certificate={selectedCertificate}
          onClose={() => setSelectedCertificate(null)}
          restoreFocusRef={triggerRef}
        />
      )}
    </>
  );
}

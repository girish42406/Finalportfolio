import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import type { Certificate } from "../data/certificates";
import { CertificateArtwork } from "./CertificateArtwork";

type CertificateModalProps = {
  certificate: Certificate;
  onClose: () => void;
  restoreFocusRef: RefObject<HTMLElement | null>;
};

export function CertificateModal({
  certificate,
  onClose,
  restoreFocusRef,
}: CertificateModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };
    window.addEventListener("keydown", closeOnEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
      restoreFocusRef.current?.focus();
    };
  }, [restoreFocusRef]);

  return (
    <div
      className="certificate-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onCloseRef.current();
      }}
    >
      <div
        className="certificate-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="certificate-modal-title"
      >
        <button
          className="certificate-modal-close"
          type="button"
          aria-label="Close certificate"
          onClick={onCloseRef.current}
          ref={closeButtonRef}
        >
          ×
        </button>
        <h2 id="certificate-modal-title">{certificate.title}</h2>
        {certificate.issuer && <p>{certificate.issuer}</p>}
        {certificate.caption && (
          <p className="certificate-modal-caption">{certificate.caption}</p>
        )}
        <CertificateArtwork
          certificate={certificate}
          className="certificate-modal-image"
        />
      </div>
    </div>
  );
}

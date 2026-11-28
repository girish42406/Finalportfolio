import { ArrowUpRight, Mail } from "lucide-react";
import type { ReactNode } from "react";
import { copy } from "../data/siteContent";

export function ContactButton({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  if (!href) {
    return (
      <span className="contact-button is-disabled" aria-disabled="true">
        <Mail size={17} aria-hidden="true" />
        {label} · {copy.missingLink}
      </span>
    );
  }
  return (
    <a className="contact-button" href={href}>
      <Mail size={17} aria-hidden="true" />
      {label}
    </a>
  );
}

export function GhostButton({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return href ? (
    <a className="ghost-button" href={href} target="_blank" rel="noopener">
      {children}
      <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  ) : (
    <span className="ghost-button is-disabled" aria-disabled="true">
      {children}
      <span className="button-placeholder">{copy.missingLink}</span>
    </span>
  );
}

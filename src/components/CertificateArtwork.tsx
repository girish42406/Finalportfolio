import { useState } from "react";
import type { Certificate } from "../data/certificates";
import { Placeholder } from "./Placeholder";

export function CertificateArtwork({
  certificate,
  className,
}: {
  certificate: Certificate;
  className: string;
}) {
  const [unavailableImage, setUnavailableImage] = useState<string | null>(null);
  const image = certificate.image;

  if (!image || unavailableImage === image) {
    return (
      <Placeholder
        label={`${certificate.title} image to be added`}
        className={className}
      />
    );
  }

  return (
    <img
      src={image}
      alt={certificate.title}
      className={className}
      onError={() => setUnavailableImage(image)}
    />
  );
}

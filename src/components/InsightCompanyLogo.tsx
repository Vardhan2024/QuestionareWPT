export type LogoId = "amazon" | "netflix" | "tesla" | "google" | "microsoft";

/** Public logo URLs (Wikimedia Commons) */
export const COMPANY_LOGO_URLS: Record<
  LogoId,
  { src: string; alt: string }
> = {
  amazon: {
    src: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
    alt: "Amazon logo",
  },
  netflix: {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
    alt: "Netflix logo",
  },
  tesla: {
    src: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Tesla_T_symbol.svg",
    alt: "Tesla logo",
  },
  google: {
    src: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
    alt: "Google logo",
  },
  microsoft: {
    src: "https://upload.wikimedia.org/wikipedia/commons/9/96/Microsoft_logo_%282012%29.svg",
    alt: "Microsoft logo",
  },
};

type Props = {
  id: LogoId;
  className?: string;
};

export function InsightCompanyLogo({ id, className = "" }: Props) {
  const { src, alt } = COMPANY_LOGO_URLS[id];

  return (
    <img
      className={`insight-logo ${className}`.trim()}
      src={src}
      alt={alt}
      width={96}
      height={48}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
    />
  );
}

export function isCompanyLogoId(id: string): id is LogoId {
  return id in COMPANY_LOGO_URLS;
}

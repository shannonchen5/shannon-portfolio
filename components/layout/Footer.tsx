import Link from "next/link";
import { RunnerMotion } from "@/components/art/RunnerMotion";
import { Button } from "@/components/ui/Button";
import { site } from "@/content/site";

const socials = [
  { label: "Resume", href: site.resume.href, icon: "resume" },
  ...site.socials.map((social) => ({
    ...social,
    icon: social.label === "LinkedIn" ? "linkedin" : "email",
  })),
  { ...site.photography, icon: "instagram" },
] as const;

const viewMore = [{ label: "Home", href: "/" }, ...site.nav];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link href="/" className="site-footer-name">
              {site.name}
            </Link>
            <h2 className="site-footer-blurb">Thanks for visiting</h2>
            <div className="mt-5">
              <Button
                href="/contact"
                className="bg-[#f2a93b]! bg-none! text-[#1a1a1a]! hover:bg-[#e09828]! hover:bg-none! focus-visible:outline-[#f2a93b]!"
              >
                Contact Me
              </Button>
            </div>
            <ul className="site-footer-icons">
              {socials.map((social) => (
                <li key={social.label}>
                  <FooterIcon href={social.href} label={social.label} icon={social.icon} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="site-footer-heading">Socials</h3>
            <ul className="site-footer-list">
              {socials.map((social) => (
                <li key={social.label}>
                  <FooterLink href={social.href}>{social.label}</FooterLink>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="View more">
            <h3 className="site-footer-heading">View more</h3>
            <ul className="site-footer-list">
              {viewMore.map((item) => (
                <li key={item.href}>
                  <FooterLink href={item.href}>{item.label}</FooterLink>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="site-footer-legal">© 2026 {site.name}</p>
      </div>

      <div className="site-footer-art" aria-hidden>
        <svg className="runner-card-grain">
          <rect width="100%" height="100%" filter="url(#paper-grain)" />
        </svg>
        <div className="site-footer-runner site-footer-runner-soft">
          <RunnerMotion variant="card" />
        </div>
        <div className="site-footer-runner site-footer-runner-mid">
          <RunnerMotion variant="card" />
        </div>
        <div className="site-footer-runner site-footer-runner-main">
          <RunnerMotion variant="card" />
        </div>
      </div>
    </footer>
  );
}

function FooterIcon({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: string;
}) {
  const className = "site-footer-icon";
  const glyph = <SocialGlyph name={icon} />;

  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={className} aria-label={label}>
        {glyph}
      </a>
    );
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} className={className} aria-label={label} target="_blank" rel="noopener noreferrer">
        {glyph}
      </a>
    );
  }

  return (
    <Link href={href} className={className} aria-label={label}>
      {glyph}
    </Link>
  );
}

function SocialGlyph({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    width: 18,
    height: 18,
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };

  if (name === "linkedin") {
    return (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M8 10.5V17M8 7.5h.01M12 17v-4.2a2 2 0 1 1 4 0V17" />
      </svg>
    );
  }

  if (name === "instagram") {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="4" />
        <circle cx="12" cy="12" r="3.2" />
        <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "email") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="2" />
        <path d="M4 7l8 6 8-6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M7 3.5h7l4 4V20.5H7z" />
      <path d="M14 3.5V8h4.5M9 12.5h6M9 16h6" />
    </svg>
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const className = "link-draw site-footer-link";

  if (!href) {
    return <span className="site-footer-link">{children}</span>;
  }

  if (href.startsWith("mailto:") || href.startsWith("tel:")) {
    return (
      <a href={href} className={className}>
        {children}
      </a>
    );
  }

  if (href.startsWith("http")) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

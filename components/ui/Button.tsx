import Link from "next/link";
import { cn } from "@/lib/cn";

type CommonProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "secondary" | "ghost";
  showArrow?: boolean;
};

type ButtonAsButton = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = CommonProps & { href: string; external?: boolean };

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variants = {
  primary:
    "bg-[image:var(--runner-accent)] text-[#1a1a1a] shadow-[var(--shadow-warm)] hover:brightness-[1.04]",
  secondary:
    "border border-transparent bg-surface text-text [background:linear-gradient(var(--surface),var(--surface))_padding-box,linear-gradient(100deg,var(--runner-pink),var(--runner-violet),var(--runner-blue))_border-box] hover:text-plum",
  ghost: "bg-transparent text-text hover:text-plum",
};

export function Button(props: ButtonProps) {
  const {
    children,
    className,
    variant = "primary",
    showArrow = variant === "primary",
  } = props;
  const classes = cn(
    "inline-flex max-w-full items-center justify-center gap-3 rounded-full px-5 py-3 text-sm font-semibold transition-[transform,filter,background-color,border-color,color] duration-200 ease-out hover:translate-x-[6px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--runner-blue)] motion-reduce:transform-none sm:px-6",
    variants[variant],
    className,
  );

  const content = (
    <>
      <span className="min-w-0 text-balance">{children}</span>
      {showArrow ? (
        <span aria-hidden className="inline-flex items-center self-center text-base leading-none">
          →
        </span>
      ) : null}
    </>
  );

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a href={href} className={classes}>
          {content}
        </a>
      );
    }
    if (external) {
      return (
        <a
          href={href}
          className={classes}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  const { type = "button", ...rest } = props as ButtonAsButton;
  return (
    <button type={type} className={classes} {...rest}>
      {content}
    </button>
  );
}

import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  /** Trailing arrow. Used on primary “Contact Me” and the case-study card. */
  icon?: "arrow";
  disabled?: boolean;
  className?: string;
};

type ButtonAsLink = CommonProps & {
  href: string;
  external?: boolean;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children" | "disabled"> & {
    href?: undefined;
  };

/** Non-interactive face for a card that is already one link. */
type ButtonAsSpan = CommonProps & {
  as: "span";
  href?: undefined;
};

export type ButtonProps = ButtonAsLink | ButtonAsButton | ButtonAsSpan;

function classesFor(variant: Variant, disabled: boolean | undefined, className?: string) {
  return cn("btn", variant === "secondary" ? "btn--secondary" : "btn--primary", disabled && "is-disabled", className);
}

function Arrow() {
  return (
    <svg
      className="arrow"
      viewBox="0 0 26 12"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 6h23M19 1.5 24 6l-5 4.5" />
    </svg>
  );
}

function Face({
  children,
  icon,
}: {
  children: React.ReactNode;
  icon?: "arrow";
}) {
  return (
    <>
      <span>{children}</span>
      {icon === "arrow" ? <Arrow /> : null}
    </>
  );
}

/** Grainy color sits behind the glass so the blur mushes it. */
function Spot({ children }: { children: React.ReactNode }) {
  return (
    <span className="cta-spot">
      <span className="cta-wash" aria-hidden="true">
        <span className="cta-blob cta-blob-a" />
        <span className="cta-blob cta-blob-b" />
        <span className="cta-blob cta-blob-c" />
      </span>
      {children}
    </span>
  );
}

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const classes = classesFor(variant, props.disabled, props.className);
  const face = <Face icon={props.icon}>{props.children}</Face>;

  if ("as" in props && props.as === "span") {
    return (
      <Spot>
        <span className={classes}>{face}</span>
      </Spot>
    );
  }

  if ("href" in props && props.href) {
    const { href, external, onClick, disabled } = props;
    if (disabled) {
      return (
        <Spot>
          <a
            href={href}
            className={classes}
            aria-disabled="true"
            onClick={(event) => {
              event.preventDefault();
              onClick?.(event);
            }}
          >
            {face}
          </a>
        </Spot>
      );
    }
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <Spot>
          <a href={href} className={classes} onClick={onClick}>
            {face}
          </a>
        </Spot>
      );
    }
    if (external || href.startsWith("http")) {
      return (
        <Spot>
          <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
            {face}
          </a>
        </Spot>
      );
    }
    return (
      <Spot>
        <Link href={href} className={classes} onClick={onClick}>
          {face}
        </Link>
      </Spot>
    );
  }

  const buttonProps = props as ButtonAsButton;
  const { type = "button", disabled, onClick } = buttonProps;
  const domProps = Object.fromEntries(
    Object.entries(buttonProps).filter(
      ([key]) =>
        !["children", "variant", "icon", "className", "type", "disabled", "onClick", "href", "as"].includes(key),
    ),
  );
  return (
    <Spot>
      <button
        type={type}
        className={classes}
        disabled={disabled}
        aria-disabled={disabled || undefined}
        onClick={onClick}
        {...domProps}
      >
        {face}
      </button>
    </Spot>
  );
}

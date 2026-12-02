import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";

type CommonProps = {
  children: React.ReactNode;
  variant?: Variant;
  /** Trailing arrow. Used on primary “Contact Me” and the case-study card. */
  icon?: "arrow";
  /** Clear glass, so color behind the pill shows through. Used on the hero. */
  glass?: boolean;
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

const GLOW_COUNT = 5;

/** Stable from the label and link, so each call to action gets its own shift. */
function glowIndex(key: string) {
  let hash = 0;
  for (let i = 0; i < key.length; i++) hash = (hash * 33 + key.charCodeAt(i)) >>> 0;
  return hash % GLOW_COUNT;
}

function classesFor(
  variant: Variant,
  disabled: boolean | undefined,
  className: string | undefined,
  glass: boolean,
  glowKey: string,
) {
  return cn(
    "btn",
    glass ? "btn--glass" : `btn-glow-${glowIndex(glowKey)}`,
    variant === "secondary" ? "btn--secondary" : "btn--primary",
    disabled && "is-disabled",
    className,
  );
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

export function Button(props: ButtonProps) {
  const variant = props.variant ?? "primary";
  const href = "href" in props ? props.href : undefined;
  const label = typeof props.children === "string" ? props.children : "";
  const classes = classesFor(
    variant,
    props.disabled,
    props.className,
    props.glass === true,
    `${href ?? ""}|${variant}|${props.icon ?? ""}|${label}`,
  );
  const face = <Face icon={props.icon}>{props.children}</Face>;

  if ("as" in props && props.as === "span") {
    return <span className={classes}>{face}</span>;
  }

  if ("href" in props && props.href) {
    const { href, external, onClick, disabled } = props;
    if (disabled) {
      return (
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
      );
    }
    if (href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a href={href} className={classes} onClick={onClick}>
          {face}
        </a>
      );
    }
    if (external || href.startsWith("http")) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer" onClick={onClick}>
          {face}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {face}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  const { type = "button", disabled, onClick } = buttonProps;
  const domProps = Object.fromEntries(
    Object.entries(buttonProps).filter(
      ([key]) =>
        !["children", "variant", "icon", "glass", "className", "type", "disabled", "onClick", "href", "as"].includes(key),
    ),
  );
  return (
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
  );
}

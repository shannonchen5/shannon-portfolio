import { Fragment, type ReactNode } from "react";

/** Percentages in a title, warm then cool when two sit close together. */
export function highlightMetrics(text: string): ReactNode {
  const parts = text.split(/(\d+%)/);
  let metric = 0;

  return parts.map((part, index) => {
    if (!/^\d+%$/.test(part)) {
      return <Fragment key={index}>{part}</Fragment>;
    }
    const cool = metric % 2 === 1;
    metric += 1;
    return (
      <span key={index} className={cool ? "hl hl--cool" : "hl"}>
        {part}
      </span>
    );
  });
}

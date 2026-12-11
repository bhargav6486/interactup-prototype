import React from "react";

interface MaskTextRevealProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p";
}

function renderWordContent(word: string) {
  const parenMatch = word.match(/^(\([^)]+\))([.,!?;:]*)$/);
  if (parenMatch) {
    return (
      <>
        <span className="italic font-normal text-terracotta">{parenMatch[1]}</span>
        {parenMatch[2]}
      </>
    );
  }
  return word;
}

/**
 * Editorial heading with parenthetical Fraunces accents.
 * Hero H1 animates once on load via `.load-mask-line` without delaying LCP (`opacity: 1`).
 * Below-the-fold headings use `.heading-mask` tied to CSS `animation-timeline: view()`.
 */
export function MaskTextReveal({
  text,
  className = "",
  as = "h1",
}: MaskTextRevealProps) {
  const Tag = as;
  const words = text.split(" ");
  const isHero = as === "h1";

  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="heading-mask-wrap inline-block align-bottom"
        >
          <span
            className={isHero ? "load-mask-line" : "heading-mask inline-block"}
            style={
              isHero
                ? { animationDelay: `${Math.min(idx, 5) * 45}ms` }
                : undefined
            }
          >
            {renderWordContent(word)}
            {idx < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}

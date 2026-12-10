"""WCAG 2.1 contrast ratio verifier for InteractUp Civic Stage design tokens."""

TOKENS = {
    "bg-ivory": "#FAF8F5",
    "bg-surface": "#FFFFFF",
    "bg-stone": "#F1EDE6",
    "bg-stage": "#111827",
    "ink-primary": "#111827",
    "ink-secondary": "#374151",
    "ink-muted": "#4B5563",
    "accent-terracotta": "#C2410C",
    "accent-terracotta-hover": "#9A3412",
    "accent-forest": "#0F5132",
    "ink-on-dark": "#FAF8F5",
    "muted-on-dark": "#D1D5DB",
    "accent-on-dark": "#FB923C",
}

PAIRS = [
    ("ink-primary", "bg-ivory"),
    ("ink-primary", "bg-surface"),
    ("ink-primary", "bg-stone"),
    ("ink-secondary", "bg-ivory"),
    ("ink-secondary", "bg-surface"),
    ("ink-secondary", "bg-stone"),
    ("ink-muted", "bg-ivory"),
    ("ink-muted", "bg-surface"),
    ("ink-muted", "bg-stone"),
    ("accent-terracotta", "bg-ivory"),
    ("accent-terracotta", "bg-surface"),
    ("accent-terracotta-hover", "bg-stone"),
    ("bg-surface", "accent-terracotta"),
    ("bg-surface", "accent-terracotta-hover"),
    ("accent-forest", "bg-ivory"),
    ("accent-forest", "bg-surface"),
    ("accent-forest", "bg-stone"),
    ("bg-surface", "accent-forest"),
    ("ink-on-dark", "bg-stage"),
    ("muted-on-dark", "bg-stage"),
    ("accent-on-dark", "bg-stage"),
]


def hex_to_rgb(h: str) -> tuple[float, float, float]:
    h = h.lstrip("#")
    return tuple(int(h[i : i + 2], 16) / 255.0 for i in (0, 2, 4))


def rel_lum(rgb: tuple[float, float, float]) -> float:
    def chan(c: float) -> float:
        return c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4

    r, g, b = (chan(c) for c in rgb)
    return 0.2126 * r + 0.7152 * g + 0.0722 * b


def contrast_ratio(h1: str, h2: str) -> float:
    l1, l2 = rel_lum(hex_to_rgb(h1)), rel_lum(hex_to_rgb(h2))
    lighter, darker = max(l1, l2), min(l1, l2)
    return round((lighter + 0.05) / (darker + 0.05), 2)


if __name__ == "__main__":
    all_pass = True
    for fg, bg in PAIRS:
        ratio = contrast_ratio(TOKENS[fg], TOKENS[bg])
        grade = "AAA" if ratio >= 7.0 else ("AA" if ratio >= 4.5 else "FAIL")
        if grade == "FAIL":
            all_pass = False
        print(f"{fg} ({TOKENS[fg]}) on {bg} ({TOKENS[bg]}): {ratio}:1 [{grade}]")
    if not all_pass:
        raise SystemExit(1)

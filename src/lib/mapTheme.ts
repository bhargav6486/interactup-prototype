/**
 * Sand & Sage dot-matrix map theme tokens.
 * Every color used by the map, dots, borders, pins, labels, caption, and footnote
 * comes from this single object.
 */
export interface MapTheme {
  mapSurface: string;
  water: string;
  land: string;
  landDot: string;
  neighborDotOpacity: number;
  coastline: string;
  countryBorder: string;
  countryLabel: string;
  waterLabel: string;
  pinFill: string;
  pinRing: string;
  pinShadow: string;
  pinSelectedFill: string;
  pinSelectedRing: string;
  pingRing: string;
  hubLabelBg: string;
  hubLabelBorder: string;
  hubLabelText: string;
  captionBg: string;
  captionBorder: string;
  captionText: string;
  footnoteText: string;
}

export const mapTheme: MapTheme = {
  mapSurface: "#D3DFD5",
  water: "#D3DFD5",
  land: "#EFE6D6",
  landDot: "#C9BDA3",
  neighborDotOpacity: 0.55,
  coastline: "#C9BDA3",
  countryBorder: "#A89B7B",
  countryLabel: "#4B5563",
  waterLabel: "#3F5A49",
  pinFill: "#FAF8F5",
  pinRing: "#0F5132",
  pinShadow: "rgba(17,24,39,0.16)",
  pinSelectedFill: "#FAF8F5",
  pinSelectedRing: "#C2410C",
  pingRing: "#C2410C",
  hubLabelBg: "#FAF8F5",
  hubLabelBorder: "#DDD3C0",
  hubLabelText: "#111827",
  captionBg: "#FAF8F5",
  captionBorder: "#DDD3C0",
  captionText: "#111827",
  footnoteText: "#4B5563",
};

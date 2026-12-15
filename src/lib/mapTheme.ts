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
  mapSurface: "var(--map-surface)",
  water: "var(--map-water)",
  land: "var(--map-land)",
  landDot: "var(--map-land-dot)",
  neighborDotOpacity: 0.55,
  coastline: "var(--map-coastline)",
  countryBorder: "var(--map-country-border)",
  countryLabel: "var(--map-country-label)",
  waterLabel: "var(--map-water-label)",
  pinFill: "var(--map-pin-fill)",
  pinRing: "var(--map-pin-ring)",
  pinShadow: "var(--map-pin-shadow)",
  pinSelectedFill: "var(--map-pin-selected-fill)",
  pinSelectedRing: "var(--map-pin-selected-ring)",
  pingRing: "var(--map-ping-ring)",
  hubLabelBg: "var(--map-hub-label-bg)",
  hubLabelBorder: "var(--map-hub-label-border)",
  hubLabelText: "var(--map-hub-label-text)",
  captionBg: "var(--map-caption-bg)",
  captionBorder: "var(--map-caption-border)",
  captionText: "var(--map-caption-text)",
  footnoteText: "var(--map-footnote-text)",
};

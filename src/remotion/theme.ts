export const theme = {
  canvas: "#05070a",
  surface: "#0e141b",
  surfaceSoft: "rgba(14, 20, 27, 0.78)",
  text: "#f5f7fb",
  muted: "#8b98a8",
  cyan: "#39d5ff",
  amber: "#ffb84d",
  red: "#ff5d73",
  border: "rgba(255,255,255,0.16)",
  shadow: "0 26px 80px rgba(0,0,0,0.45)",
};

export const brandLabel = (brand: string): string => {
  if (brand === "tao-outsider") {
    return "TAO OUTSIDER";
  }

  if (brand === "personal") {
    return "VICTOR LAMENHA";
  }

  return "CODEX VIDEO STUDIO";
};

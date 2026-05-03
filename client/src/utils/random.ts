/**
 * Returns a random integer between min and max (both inclusive).
 */
export const getRandomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const hslToHex = (h: number, s: number, l: number) => {
  s /= 100;
  l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) =>
    Math.round(
      255 * (l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)))),
    );

  return `#${[f(0), f(8), f(4)]
    .map((x) => x.toString(16).padStart(2, "0"))
    .join("")}`;
};

export const getRandomHexColor = () => {
  const h = Math.floor(Math.random() * 360); // Hue
  const s = getRandomInt(60, 80); // Saturation
  const l = getRandomInt(55, 70); // Lightness
  return hslToHex(h, s, l);
};

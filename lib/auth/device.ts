const BROWSERS: [RegExp, string][] = [
  [/Edg/, "Edge"],
  [/OPR|Opera/, "Opera"],
  [/SamsungBrowser/, "Samsung Internet"],
  [/Firefox|FxiOS/, "Firefox"],
  [/Chrome|CriOS/, "Chrome"],
  [/Safari/, "Safari"],
];
const SYSTEMS: [RegExp, string][] = [
  [/iPhone/, "iPhone"],
  [/iPad/, "iPad"],
  [/Android/, "Android"],
  [/Windows/, "Windows"],
  [/Mac OS X|Macintosh/, "Mac"],
  [/CrOS/, "Chromebook"],
  [/Linux/, "Linux"],
];

const match = (list: [RegExp, string][], ua: string) => list.find(([re]) => re.test(ua))?.[1];

/** "Chrome no Windows", para a pessoa reconhecer os próprios aparelhos. */
export function deviceName(userAgent: string | null): string {
  const browser = match(BROWSERS, userAgent ?? "");
  const system = match(SYSTEMS, userAgent ?? "");
  if (browser && system) return `${browser} no ${system}`;
  return browser ?? system ?? "Aparelho não identificado";
}

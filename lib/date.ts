// Post dates are plain YYYY-MM-DD, so format them in UTC: the same text on the server and in every browser.
const fmt = (o: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...o });
  return (d: string) => f.format(new Date(d));
};
export const shortDate = fmt({ day: "numeric", month: "short" });
export const longDate = fmt({ day: "numeric", month: "long", year: "numeric" });
export const monthYear = fmt({ month: "long", year: "numeric" });

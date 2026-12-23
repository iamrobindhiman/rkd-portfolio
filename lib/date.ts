// Post dates are plain YYYY-MM-DD. Formatted by hand, not with Intl: browsers disagree
// ("1 Sep" in Safari, "1 Sept" on the server), and React then throws the page's HTML away.
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const parts = (d: string) => {
  const [y, m, day] = d.slice(0, 10).split("-").map(Number);
  return { y, month: MONTHS[m - 1], day };
};
export const shortDate = (d: string) => { const p = parts(d); return `${p.day} ${p.month.slice(0, 3)}`; };
export const longDate = (d: string) => { const p = parts(d); return `${p.day} ${p.month} ${p.y}`; };
export const monthYear = (d: string) => { const p = parts(d); return `${p.month} ${p.y}`; };

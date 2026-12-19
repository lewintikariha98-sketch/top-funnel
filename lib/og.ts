/** Share-card image for a page: the Top Funnel card with the page's own title on it (LinkedIn, WhatsApp, X, Slack). */
export function ogImages(title: string, kicker?: string) {
  const q = new URLSearchParams({ t: title.slice(0, 110) });
  if (kicker) q.set("k", kicker.slice(0, 40));
  return [{ url: `/og?${q.toString()}`, width: 1200, height: 630, alt: title }];
}

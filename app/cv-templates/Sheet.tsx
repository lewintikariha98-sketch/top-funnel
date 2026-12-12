import { fresherCvHtml, type CvRole, type CvStyle } from "@/lib/cv-data";

/** A server-rendered A4 preview of a role's fresher CV, scaled to its box by CSS. */
export function Sheet({ r, style, big, label }: { r: CvRole; style: CvStyle; big?: boolean; label: string }) {
  return (
    <div
      className={big ? "sheet big" : "sheet"}
      role="img"
      aria-label={label}
      dangerouslySetInnerHTML={{ __html: fresherCvHtml(r, style) }}
    />
  );
}

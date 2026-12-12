/** Tag colour for "how easy is it to break in": lime for great, cobalt for good, pink for later. */
export const easeClass = (ease: string) => (ease.startsWith("Great") ? "" : ease.startsWith("Good") ? "mid" : "late");

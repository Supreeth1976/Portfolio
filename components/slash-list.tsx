/**
 * "A, B, C and D" as plain prose punctuation. Each item stays on one line;
 * lines wrap only between items.
 */
export function JoinList({ items }: { items: string[] }) {
  return items.map((item, k) => (
    <span key={item}>
      <span className="whitespace-nowrap">{item}</span>
      {k < items.length - 2 && ", "}
      {k === items.length - 2 && " and "}
    </span>
  ));
}

/** Plain-string version for places that need text, e.g. tag lines. */
export const joinList = (items: string[]) =>
  items.length < 2 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

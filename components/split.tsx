import { Fragment, type CSSProperties } from "react";

type Props = {
  /** Text to split. Wrap words in *asterisks* to highlight them in bronze. "\n" forces a line break. */
  text: string;
  by?: "char" | "word";
  /** Index offset, so several Split blocks can share one stagger sequence */
  start?: number;
};

/**
 * Splits text into spans carrying an index (`--i`) for staggered CSS reveals.
 * Characters stay grouped inside their word so lines never break mid-word.
 * Screen readers read the plain sentence from a visually hidden copy.
 */
export function Split({ text, by = "word", start = 0 }: Props) {
  let i = start;
  const plain = text.replace(/\*/g, "").replace(/\n/g, " ");
  const lines = text.split("\n");

  return (
    <>
      <span className="sr-only">{plain}</span>
      <span aria-hidden>
        {lines.map((line, li) => (
          <Fragment key={li}>
            {li > 0 && <br />}
            {tokenize(line).map((tok, ti) => {
              const content =
                by === "char" ? (
                  <span className="inline-block whitespace-nowrap">
                    {[...tok.word].map((ch, ci) => (
                      <span key={ci} className="c" style={{ "--i": i++ } as CSSProperties}>
                        {ch}
                      </span>
                    ))}
                  </span>
                ) : (
                  <span className="w" style={{ "--i": i++ } as CSSProperties}>
                    {tok.word}
                  </span>
                );
              return (
                <Fragment key={ti}>
                  {ti > 0 && " "}
                  {tok.em ? <em>{content}</em> : content}
                </Fragment>
              );
            })}
          </Fragment>
        ))}
      </span>
    </>
  );
}

function tokenize(line: string) {
  const out: { word: string; em: boolean }[] = [];
  let em = false;
  for (const raw of line.split(" ").filter(Boolean)) {
    let w = raw;
    let isEm: boolean = em;
    if (w.startsWith("*")) {
      em = true;
      isEm = true;
      w = w.slice(1);
    }
    const close = w.indexOf("*");
    if (close !== -1) {
      w = w.slice(0, close) + w.slice(close + 1); // keeps punctuation after the closing *
      isEm = true;
      em = false;
    }
    out.push({ word: w, em: isEm });
  }
  return out;
}

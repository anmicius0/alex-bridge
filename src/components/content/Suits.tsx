/** Colours ♥ and ♦ red (DESIGN.md quiz rule); ♠ and ♣ keep the text colour. */
export function Suits({ text }: { text: string }) {
  return text
    .split(/([♥♦])/)
    .map((part, i) =>
      /[♥♦]/.test(part) ? (
        <span key={i} className="app-suit app-suit--red">
          {part}
        </span>
      ) : (
        part
      )
    );
}

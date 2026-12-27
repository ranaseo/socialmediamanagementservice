import Link from "next/link";

const LINK = /\[([^\]]+)\]\(((?:https:\/\/|\/)[^\s)]+)\)/g;

/** Plain text with optional inline links written as [text](/path) or [text](https://...). */
export function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let last = 0;
  for (const match of text.matchAll(LINK)) {
    const [raw, label, href] = match;
    parts.push(text.slice(last, match.index));
    parts.push(
      href.startsWith("/") ? (
        <Link key={match.index} href={href}>
          {label}
        </Link>
      ) : (
        <a key={match.index} href={href}>
          {label}
        </a>
      ),
    );
    last = match.index + raw.length;
  }
  parts.push(text.slice(last));
  return <>{parts}</>;
}

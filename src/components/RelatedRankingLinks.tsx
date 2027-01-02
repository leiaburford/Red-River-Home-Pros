import Link from "next/link";
import { getRankingLinks } from "@/content/ranking-push";

export function RelatedRankingLinks({ path }: { path: string }) {
  const links = getRankingLinks(path);
  if (links.length === 0) return null;
  return (
    <p className="mt-6">
      Related local pages:{" "}
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? (index === links.length - 1 ? " and " : ", ") : null}
          <Link href={link.href}>{link.anchor}</Link>
        </span>
      ))}
      .
    </p>
  );
}

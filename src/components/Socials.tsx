import { site } from "@/config/site";
import Icon, { type IconName } from "./Icon";

const LABELS: Record<keyof typeof site.social, string> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  x: "X",
};

export default function Socials({ className = "social" }: { className?: string }) {
  const items = (Object.keys(site.social) as (keyof typeof site.social)[]).filter((k) => site.social[k]);
  if (!items.length) return null;
  return (
    <ul className={className}>
      {items.map((k) => (
        <li key={k}>
          <a href={site.social[k]} target="_blank" rel="noopener" aria-label={LABELS[k]}>
            <Icon name={k as IconName} />
          </a>
        </li>
      ))}
    </ul>
  );
}

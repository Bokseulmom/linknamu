import type { LinkItem } from "@/data/profile";

type Props = {
  link: LinkItem;
  count?: number;
  onClick: () => void;
};

export default function LinkCard({ link, count, onClick }: Props) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className="relative flex min-h-[60px] items-center justify-center rounded-2xl border border-white/70 bg-white/45 px-14 py-4 text-[15px] font-semibold shadow-[0_6px_24px_-12px_rgba(176,98,52,0.35)] backdrop-blur-md transition duration-300 ease-out hover:bg-white/65 hover:shadow-[0_10px_28px_-12px_rgba(176,98,52,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 active:scale-[0.99] dark:border-white/10 dark:bg-white/[0.06] dark:shadow-[0_6px_24px_-12px_rgba(0,0,0,0.6)] dark:hover:bg-white/[0.1]"
    >
      <span className="truncate">{link.title}</span>
      {count !== undefined && (
        <span className="absolute right-5 text-xs font-normal tabular-nums text-stone-400 dark:text-stone-500">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}

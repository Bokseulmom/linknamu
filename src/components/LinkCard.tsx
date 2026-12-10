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
      className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 font-medium shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-400 hover:shadow-md active:translate-y-0 dark:border-gray-700 dark:bg-gray-800 dark:hover:border-emerald-500"
    >
      <span className="truncate">{link.title}</span>
      {count !== undefined && (
        <span className="ml-3 shrink-0 text-xs text-gray-500 dark:text-gray-400">
          {count.toLocaleString()}회
        </span>
      )}
    </a>
  );
}

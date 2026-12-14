"use client";

import { useEffect, useState } from "react";
import type { LinkItem } from "@/data/profile";
import LinkCard from "./LinkCard";

/** 서버에서 실제 값을 받기 전에 보여 줄 클릭 수 */
const PLACEHOLDER_COUNT = 0;

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 서버에서 받은 클릭 수 (받기 전에는 null)
  const [serverCounts, setServerCounts] = useState<Record<string, number> | null>(null);
  // 이 페이지에서 누른 횟수 (서버 값을 받기 전에 누른 것도 잃지 않도록 따로 보관)
  const [localClicks, setLocalClicks] = useState<Record<string, number>>({});

  useEffect(() => {
    // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옴
    fetch("/api/clicks", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => data?.counts && setServerCounts(data.counts))
      .catch(() => {});
  }, []);

  const handleClick = (id: string) => {
    // 새 탭으로 이동하거나 페이지를 떠나도 요청이 전송되도록 sendBeacon 사용
    const body = new Blob([JSON.stringify({ id })], { type: "application/json" });
    if (!navigator.sendBeacon?.("/api/clicks", body)) {
      fetch("/api/clicks", { method: "POST", body, keepalive: true }).catch(() => {});
    }
    setLocalClicks((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-10 flex w-full flex-col gap-4">
      {links.map((link) => {
        const base = serverCounts?.[link.id] ?? PLACEHOLDER_COUNT;
        return (
          <li key={link.id}>
            <LinkCard
              link={link}
              count={base + (localClicks[link.id] ?? 0)}
              onClick={() => handleClick(link.id)}
            />
          </li>
        );
      })}
    </ul>
  );
}

import { NextResponse } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";
import { links } from "@/data/profile";

export const dynamic = "force-dynamic";

const validIds = new Set(links.map((l) => l.id));

/** 링크별 클릭 수 조회 */
export async function GET() {
  try {
    const clicks = await getClicksCollection();
    if (!clicks) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }

    // 모든 링크의 클릭 수를 한 번의 쿼리로 조회
    const docs = await clicks.find({ _id: { $in: Array.from(validIds) } }).toArray();
    const counts: Record<string, number> = Object.fromEntries(links.map((l) => [l.id, 0]));
    for (const doc of docs) counts[doc._id] = doc.count;

    return NextResponse.json({ counts });
  } catch (err) {
    console.error("[clicks] 조회 실패:", err);
    return NextResponse.json({ error: "클릭 수를 불러오지 못했습니다." }, { status: 500 });
  }
}

/** 링크 클릭 1회 기록. body: { id: string } */
export async function POST(request: Request) {
  let id: unknown;
  try {
    ({ id } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청입니다." }, { status: 400 });
  }
  if (typeof id !== "string" || !validIds.has(id)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  try {
    const clicks = await getClicksCollection();
    if (!clicks) {
      return NextResponse.json({ error: "MONGODB_URI가 설정되지 않았습니다." }, { status: 503 });
    }

    // 문서가 없으면 새로 만들고(upsert), 있으면 count를 1 증가
    await clicks.updateOne({ _id: id }, { $inc: { count: 1 } }, { upsert: true });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[clicks] 기록 실패:", err);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}

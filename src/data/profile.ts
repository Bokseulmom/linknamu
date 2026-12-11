export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 (예: "/profile.jpg"). 비워두면 이름 첫 글자로 표시 */
  image?: string;
};

export const profile: Profile = {
  name: "김선미",
  bio: "친절한 수능 영어선생님",
  image: "/profile.jpg",
};

// TODO: 실제 링크로 바꿔 주세요. id는 클릭 수 집계 키로 쓰이므로 바꾸지 않는 게 좋습니다.
export const links: LinkItem[] = [
  { id: "github", title: "🐙 깃허브", url: "https://github.com/Bokseulmom" },
  { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/jlsm6903" },
  { id: "email", title: "📫 이메일", url: "mailto:jlsm6903@naver.com" },
];

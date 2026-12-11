import Image from "next/image";
import type { Profile as ProfileData } from "@/data/profile";

// 흰 테두리 + 따뜻한 색의 부드러운 그림자로 사진이 살짝 떠 보이게
const avatarClass =
  "h-28 w-28 rounded-full ring-4 ring-white/80 shadow-[0_14px_32px_-10px_rgba(176,98,52,0.45),0_4px_10px_-4px_rgba(176,98,52,0.25)] dark:ring-white/10 dark:shadow-[0_14px_32px_-10px_rgba(0,0,0,0.7)]";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={112}
          height={112}
          className={`${avatarClass} object-cover`}
          priority
        />
      ) : (
        <div
          aria-hidden
          className={`${avatarClass} flex items-center justify-center bg-gradient-to-br from-orange-100 to-orange-200 text-4xl font-bold text-orange-700 dark:from-stone-700 dark:to-stone-800 dark:text-orange-200`}
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] text-stone-500 dark:text-stone-400">{bio}</p>
    </section>
  );
}

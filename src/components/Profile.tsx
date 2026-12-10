import Image from "next/image";
import type { Profile as ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <section className="flex flex-col items-center text-center">
      {image ? (
        <Image
          src={image}
          alt={`${name} 프로필 사진`}
          width={106}
          height={106}
          className="h-[106px] w-[106px] rounded-full object-cover ring-2 ring-emerald-500/40"
          priority
        />
      ) : (
        <div
          aria-hidden
          className="flex h-[106px] w-[106px] items-center justify-center rounded-full bg-emerald-100 text-3xl font-bold text-emerald-700 ring-2 ring-emerald-500/40 dark:bg-emerald-900 dark:text-emerald-200"
        >
          {name.charAt(0)}
        </div>
      )}
      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">{bio}</p>
    </section>
  );
}

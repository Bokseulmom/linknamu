import Profile from "@/components/Profile";
import LinkList from "@/components/LinkList";
import ThemeToggle from "@/components/ThemeToggle";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-7 pb-16 pt-6 sm:px-8 sm:pt-10">
      <div className="flex justify-end">
        <ThemeToggle />
      </div>
      <div className="mt-6 flex flex-col items-center sm:mt-8">
        <Profile {...profile} />
        <LinkList links={links} />
      </div>
    </main>
  );
}

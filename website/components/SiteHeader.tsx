import { ADD_SKILL_URL } from "@/lib/site";
import { btnPrimary } from "@/lib/ui";
import { Nav } from "./Nav";
import { HeaderSearch } from "./HeaderSearch";
import { ThemeToggle } from "./ThemeToggle";
import { Wordmark } from "./Wordmark";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-canvas/88 backdrop-blur-md">
      <div className="wrap flex flex-wrap items-center gap-x-4 gap-y-3 py-3 lg:h-16 lg:flex-nowrap lg:py-0">
        <Wordmark />
        <div className="hidden lg:block">
          <Nav />
        </div>
        <div className="order-3 w-full lg:order-none lg:ms-auto lg:w-auto">
          <HeaderSearch />
        </div>
        <div className="ms-auto flex items-center gap-2 lg:ms-0">
          <a className={`${btnPrimary} max-[479px]:hidden`} href={ADD_SKILL_URL}>
            Contribute
          </a>
          <ThemeToggle />
        </div>
      </div>
      <div className="wrap no-scrollbar overflow-x-auto pb-2 lg:hidden">
        <Nav />
      </div>
    </header>
  );
}

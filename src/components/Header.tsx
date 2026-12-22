import Nav from "./Nav";
import MobileNav from "./MobileNav";
import HireLink from "./HireLink";
import Availability from "./Availability";
import Wordmark from "./Wordmark";

const Header = () => {
  return (
    <header className="proof relative z-[var(--z-sticky)]">
      <div className="container flex h-[72px] items-center justify-between gap-6 lg:h-24">
        <Wordmark />

        {/* Desktop nav */}
        <div className="hidden lg:block">
          <Nav />
        </div>

        <div className="flex items-center gap-5">
          <Availability />
          <HireLink className="btn hidden lg:inline-flex" />
          <div className="lg:hidden">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

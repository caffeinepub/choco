import { useStore } from "@/store";
import { Link, Outlet, useRouterState } from "@tanstack/react-router";
import { CirclePlay, House, MessageCircle, User } from "lucide-react";

const NAV_ITEMS = [
  { path: "/", icon: House, label: "Home" },
  { path: "/stories", icon: CirclePlay, label: "Stories" },
  { path: "/chats", icon: MessageCircle, label: "Chats" },
  { path: "/profile", icon: User, label: "Profile" },
] as const;

function ChocoHeader() {
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  const currentUser = useStore((s) => s.currentUser);

  if (!isAuthenticated) return null;

  return (
    <header className="sticky top-0 z-40 w-full gradient-primary shadow-elevated">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex-1" />
        <h1 className="font-display text-3xl font-black tracking-tight text-white drop-shadow-sm">
          Choco
        </h1>
        <div className="flex-1 flex justify-end">
          {currentUser && (
            <Link to="/profile">
              <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/40 shadow-md">
                <img
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                  className="w-full h-full object-cover"
                />
              </div>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}

function BottomNav() {
  const isAuthenticated = useStore((s) => s.isAuthenticated);
  const routerState = useRouterState();
  const pathname = routerState.location.pathname;

  if (!isAuthenticated) return null;

  return (
    <nav
      className="sticky bottom-0 z-40 w-full bg-card border-t border-border shadow-elevated"
      data-ocid="bottom-nav"
    >
      <div className="flex items-center justify-around px-2 py-2">
        {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
          const isActive =
            path === "/" ? pathname === "/" : pathname.startsWith(path);

          return (
            <Link
              key={path}
              to={path}
              className="flex flex-col items-center gap-0.5 py-1 px-3 min-w-0 transition-smooth"
              data-ocid={`nav-${label.toLowerCase()}`}
            >
              <div
                className={`relative p-1.5 rounded-xl transition-smooth ${
                  isActive
                    ? "gradient-primary shadow-md"
                    : "text-muted-foreground"
                }`}
              >
                <Icon
                  size={22}
                  className={isActive ? "text-white" : ""}
                  strokeWidth={isActive ? 2.5 : 2}
                />
              </div>
              <span
                className={`text-[10px] font-semibold tracking-wide transition-smooth ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

export default function Layout() {
  const isAuthenticated = useStore((s) => s.isAuthenticated);

  return (
    <div className="min-h-screen bg-muted/20 flex items-start justify-center">
      {/* Outer frame background — dark pink outside mobile frame */}
      <div className="fixed inset-0 bg-gradient-to-br from-primary/20 via-background to-accent/10 -z-10" />

      {/* Mobile app frame */}
      <div className="relative w-full max-w-sm min-h-screen bg-background flex flex-col shadow-elevated">
        <ChocoHeader />

        {/* Scrollable content area */}
        <main
          className={`flex-1 overflow-y-auto ${isAuthenticated ? "" : ""}`}
          style={{ scrollbarWidth: "none" }}
        >
          <Outlet />
        </main>

        <BottomNav />

        {/* Branding footer — only show on non-auth pages to avoid clutter */}
        {!isAuthenticated && (
          <footer className="py-3 px-4 bg-card/50 border-t border-border text-center">
            <p className="text-[10px] text-muted-foreground">
              © {new Date().getFullYear()}.{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-accent transition-smooth"
              >
                Built with love using caffeine.ai
              </a>
            </p>
          </footer>
        )}
      </div>
    </div>
  );
}

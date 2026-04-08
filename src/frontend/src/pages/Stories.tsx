import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { getStoriesByUser, getUserById, useStore } from "@/store";
import type { Story, User } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Eye, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Constants ────────────────────────────────────────────────────────────────
const STORY_DURATION = 5000;
const HOURS_24 = 24 * 60 * 60 * 1000;

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ─── Progress Bar ─────────────────────────────────────────────────────────────

interface ProgressBarsProps {
  count: number;
  activeIdx: number;
  progress: number;
}

function ProgressBars({ count, activeIdx, progress }: ProgressBarsProps) {
  return (
    <div className="flex gap-[3px]">
      {Array.from({ length: count }, (_, i) => i).map((i) => (
        <div
          key={i}
          className="flex-1 rounded-full overflow-hidden"
          style={{ height: 3, background: "rgba(255,255,255,0.3)" }}
        >
          <div
            className="h-full rounded-full"
            style={{
              width:
                i < activeIdx
                  ? "100%"
                  : i === activeIdx
                    ? `${progress}%`
                    : "0%",
              background:
                i < activeIdx
                  ? "white"
                  : i === activeIdx
                    ? "linear-gradient(90deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))"
                    : "transparent",
              transition: "none",
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ─── Story Viewer (full-screen) ───────────────────────────────────────────────

interface StoryViewerProps {
  userIds: string[];
  initialUserIndex: number;
  onClose: () => void;
}

function StoryViewer({ userIds, initialUserIndex, onClose }: StoryViewerProps) {
  const navigate = useNavigate();
  const { users, stories, markStorySeen } = useStore();

  const [userIndex, setUserIndex] = useState(initialUserIndex);
  const [storyIndex, setStoryIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [paused, setPaused] = useState(false);
  const [fading, setFading] = useState(false);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const elapsedRef = useRef<number>(0);
  const startRef = useRef<number>(Date.now());

  const activeStories = stories.filter(
    (s) => Date.now() - s.timestamp < HOURS_24,
  );
  const currentUserId = userIds[userIndex];
  const currentUser = currentUserId
    ? getUserById(users, currentUserId)
    : undefined;
  const userStories: Story[] = currentUserId
    ? getStoriesByUser(activeStories, currentUserId)
    : [];
  const currentStory: Story | undefined = userStories[storyIndex];

  // Mark story seen whenever it changes
  useEffect(() => {
    if (!currentStory) return;
    markStorySeen(currentStory.id);
  }, [currentStory, markStorySeen]);

  const doAdvance = useCallback(
    (direction: "next" | "prev") => {
      setFading(true);
      setTimeout(() => {
        setFading(false);
        setProgress(0);
        elapsedRef.current = 0;
        startRef.current = Date.now();

        if (direction === "next") {
          if (storyIndex < userStories.length - 1) {
            setStoryIndex((i) => i + 1);
          } else if (userIndex < userIds.length - 1) {
            setUserIndex((u) => u + 1);
            setStoryIndex(0);
          } else {
            onClose();
            navigate({ to: "/" });
          }
        } else {
          if (storyIndex > 0) {
            setStoryIndex((i) => i - 1);
          } else if (userIndex > 0) {
            setUserIndex((u) => u - 1);
            setStoryIndex(0);
          }
        }
      }, 180);
    },
    [
      storyIndex,
      userStories.length,
      userIndex,
      userIds.length,
      onClose,
      navigate,
    ],
  );

  // Progress ticker
  useEffect(() => {
    if (paused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    startRef.current = Date.now() - elapsedRef.current;

    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      elapsedRef.current = elapsed;
      const pct = Math.min((elapsed / STORY_DURATION) * 100, 100);
      setProgress(pct);
      if (pct >= 100) {
        if (intervalRef.current) clearInterval(intervalRef.current);
        doAdvance("next");
      }
    }, 40);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [paused, doAdvance]);

  const handleTap = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const { clientX, currentTarget } = e;
      const { left, width } = currentTarget.getBoundingClientRect();
      if (clientX - left < width / 2) {
        doAdvance("prev");
      } else {
        doAdvance("next");
      }
    },
    [doAdvance],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "ArrowRight" || e.key === " ") doAdvance("next");
      if (e.key === "ArrowLeft") doAdvance("prev");
      if (e.key === "Escape") onClose();
    },
    [doAdvance, onClose],
  );

  if (!currentStory || !currentUser) return null;

  const seenViewers = currentStory.seenBy
    .slice(0, 5)
    .map((id) => getUserById(users, id))
    .filter((u): u is User => Boolean(u));

  return (
    <div
      className="fixed inset-0 z-50 bg-black"
      style={{ touchAction: "none" }}
      data-ocid="story-viewer"
    >
      {/* Full-screen image */}
      <div
        className="absolute inset-0"
        style={{ opacity: fading ? 0 : 1, transition: "opacity 0.18s ease" }}
      >
        <img
          src={currentStory.imageUrl}
          alt="Story"
          className="w-full h-full object-cover"
          draggable={false}
        />
        {/* Gradient scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 28%, transparent 68%, rgba(0,0,0,0.65) 100%)",
          }}
        />
      </div>

      {/* ── Top UI ── */}
      <div className="relative z-10 px-3 pt-3 pb-2">
        <div className="mb-3">
          <ProgressBars
            count={userStories.length}
            activeIdx={storyIndex}
            progress={progress}
          />
        </div>

        {/* Author row */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="rounded-full p-[2px]"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))",
              }}
            >
              <Avatar className="w-8 h-8">
                <AvatarImage
                  src={currentUser.avatarUrl}
                  alt={currentUser.displayName}
                />
                <AvatarFallback>{currentUser.displayName[0]}</AvatarFallback>
              </Avatar>
            </div>
            <div>
              <p className="text-white font-semibold text-sm font-display leading-tight">
                {currentUser.displayName}
              </p>
              <p className="text-white/65 text-xs">
                {timeAgo(currentStory.timestamp)}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="p-2 rounded-full text-white hover:bg-white/20 transition-smooth"
            aria-label="Close story viewer"
            data-ocid="story-close"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Tap / keyboard zone */}
      <div
        role="button"
        tabIndex={0}
        className="absolute inset-0 z-20"
        onClick={handleTap}
        onKeyDown={handleKeyDown}
        onMouseDown={() => setPaused(true)}
        onMouseUp={() => setPaused(false)}
        onMouseLeave={() => setPaused(false)}
        onTouchStart={() => setPaused(true)}
        onTouchEnd={() => setPaused(false)}
        aria-label="Story navigation: left half to go back, right half to advance"
        style={{ cursor: "pointer" }}
      />

      {/* ── Bottom UI ── */}
      <div className="absolute bottom-0 left-0 right-0 z-10 px-4 pb-10">
        <div className="flex items-center gap-2">
          <Eye size={15} className="text-white/60 flex-shrink-0" />
          {seenViewers.length > 0 && (
            <div className="flex -space-x-2">
              {seenViewers.map((u) => (
                <img
                  key={u.id}
                  src={u.avatarUrl}
                  alt={u.displayName}
                  className="w-6 h-6 rounded-full border-[1.5px] border-black object-cover"
                />
              ))}
            </div>
          )}
          <span className="text-white/75 text-sm">
            Seen by{" "}
            <span className="text-white font-semibold">
              {currentStory.seenBy.length}
            </span>{" "}
            {currentStory.seenBy.length === 1 ? "person" : "people"}
          </span>
        </div>
      </div>
    </div>
  );
}

// ─── Stories List Page ────────────────────────────────────────────────────────

export default function Stories() {
  const { users, stories, currentUser } = useStore();
  const [activeUserIdx, setActiveUserIdx] = useState<number | null>(null);

  const now = Date.now();
  const activeStories = stories.filter((s) => now - s.timestamp < HOURS_24);

  // Users with active stories, current user first
  const usersWithStories = users.filter((u) =>
    activeStories.some((s) => s.userId === u.id),
  );
  const sortedUsers: User[] = [
    ...usersWithStories.filter((u) => u.id === currentUser?.id),
    ...usersWithStories.filter((u) => u.id !== currentUser?.id),
  ];
  const userIds = sortedUsers.map((u) => u.id);

  function hasUnread(userId: string): boolean {
    if (!currentUser) return true;
    return getStoriesByUser(activeStories, userId).some(
      (s) => !s.seenBy.includes(currentUser.id),
    );
  }

  return (
    <>
      {activeUserIdx !== null && (
        <StoryViewer
          userIds={userIds}
          initialUserIndex={activeUserIdx}
          onClose={() => setActiveUserIdx(null)}
        />
      )}

      <div
        className="min-h-screen bg-background pb-24"
        data-ocid="stories-page"
      >
        {/* Page header */}
        <div className="bg-card border-b border-border px-4 py-4 shadow-subtle">
          <h1
            className="text-2xl font-bold font-display"
            style={{
              background: "var(--gradient-primary)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Stories
          </h1>
          <p className="text-muted-foreground text-xs mt-0.5">
            Disappear after 24 hours
          </p>
        </div>

        {/* Horizontal story rings */}
        <div className="px-4 py-4 border-b border-border">
          <div
            className="flex gap-4 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
            data-ocid="stories-list"
          >
            {sortedUsers.map((user, idx) => {
              const unread = hasUnread(user.id);
              return (
                <button
                  type="button"
                  key={user.id}
                  onClick={() => setActiveUserIdx(idx)}
                  className="flex flex-col items-center gap-1.5 flex-shrink-0 w-16 transition-smooth hover:scale-105 active:scale-95"
                  data-ocid={`story-ring-${user.id}`}
                >
                  <div
                    className="p-[2.5px] rounded-full"
                    style={{
                      background: unread
                        ? "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))"
                        : "rgba(255,255,255,0.15)",
                    }}
                  >
                    <div className="p-[2px] rounded-full bg-background">
                      <Avatar className="w-12 h-12">
                        <AvatarImage
                          src={user.avatarUrl}
                          alt={user.displayName}
                        />
                        <AvatarFallback>{user.displayName[0]}</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>
                  <span className="text-xs text-foreground/80 font-medium truncate w-full text-center">
                    {user.id === currentUser?.id
                      ? "You"
                      : user.displayName.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Story preview grid */}
        <div className="px-4 py-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
            Recent
          </p>
          {sortedUsers.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-20 text-center"
              data-ocid="stories-empty"
            >
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
                style={{ background: "var(--gradient-primary)" }}
              >
                <Eye size={28} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-foreground text-lg">
                No stories yet
              </h3>
              <p className="text-muted-foreground text-sm mt-1 max-w-[200px]">
                Stories from your friends will appear here
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              {sortedUsers.map((user, idx) => {
                const uStories = getStoriesByUser(activeStories, user.id);
                const latest = [...uStories].sort(
                  (a, b) => b.timestamp - a.timestamp,
                )[0];
                if (!latest) return null;
                const unread = hasUnread(user.id);

                return (
                  <button
                    type="button"
                    key={user.id}
                    onClick={() => setActiveUserIdx(idx)}
                    className="relative rounded-2xl overflow-hidden aspect-[3/4] transition-smooth hover:scale-[1.03] active:scale-[0.97]"
                    data-ocid={`story-preview-${user.id}`}
                  >
                    <img
                      src={latest.imageUrl}
                      alt={`${user.displayName}'s story`}
                      className="w-full h-full object-cover"
                    />
                    {/* Bottom gradient */}
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.72) 100%)",
                      }}
                    />
                    {/* Pink ring when unread */}
                    {unread && (
                      <div
                        className="absolute inset-0 rounded-2xl pointer-events-none"
                        style={{
                          boxShadow: "inset 0 0 0 2.5px oklch(0.62 0.27 315)",
                        }}
                      />
                    )}
                    {/* Avatar chip */}
                    <div className="absolute top-2.5 left-2.5">
                      <div
                        className="p-[2px] rounded-full"
                        style={{
                          background: unread
                            ? "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))"
                            : "rgba(255,255,255,0.4)",
                        }}
                      >
                        <Avatar className="w-7 h-7">
                          <AvatarImage
                            src={user.avatarUrl}
                            alt={user.displayName}
                          />
                          <AvatarFallback>{user.displayName[0]}</AvatarFallback>
                        </Avatar>
                      </div>
                    </div>
                    {/* Bottom info */}
                    <div className="absolute bottom-0 left-0 right-0 p-3">
                      <p className="text-white text-xs font-semibold font-display truncate leading-tight">
                        {user.id === currentUser?.id
                          ? "You"
                          : user.displayName.split(" ")[0]}
                      </p>
                      <p className="text-white/55 text-[10px] mt-0.5">
                        {timeAgo(latest.timestamp)}
                      </p>
                      <p className="text-white/45 text-[10px]">
                        {uStories.length}{" "}
                        {uStories.length === 1 ? "story" : "stories"}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

import { c as createLucideIcon, u as useStore, r as reactExports, j as jsxRuntimeExports, d as getStoriesByUser, e as useNavigate, g as getUserById } from "./index-BpAoXy_I.js";
import { A as Avatar, a as AvatarImage, b as AvatarFallback, X } from "./avatar-CVAv0GVx.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Eye = createLucideIcon("eye", __iconNode);
const STORY_DURATION = 5e3;
const HOURS_24 = 24 * 60 * 60 * 1e3;
function timeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
function ProgressBars({ count, activeIdx, progress }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex gap-[3px]", children: Array.from({ length: count }, (_, i) => i).map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "flex-1 rounded-full overflow-hidden",
      style: { height: 3, background: "rgba(255,255,255,0.3)" },
      children: /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "h-full rounded-full",
          style: {
            width: i < activeIdx ? "100%" : i === activeIdx ? `${progress}%` : "0%",
            background: i < activeIdx ? "white" : i === activeIdx ? "linear-gradient(90deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))" : "transparent",
            transition: "none"
          }
        }
      )
    },
    i
  )) });
}
function StoryViewer({ userIds, initialUserIndex, onClose }) {
  const navigate = useNavigate();
  const { users, stories, markStorySeen } = useStore();
  const [userIndex, setUserIndex] = reactExports.useState(initialUserIndex);
  const [storyIndex, setStoryIndex] = reactExports.useState(0);
  const [progress, setProgress] = reactExports.useState(0);
  const [paused, setPaused] = reactExports.useState(false);
  const [fading, setFading] = reactExports.useState(false);
  const intervalRef = reactExports.useRef(null);
  const elapsedRef = reactExports.useRef(0);
  const startRef = reactExports.useRef(Date.now());
  const activeStories = stories.filter(
    (s) => Date.now() - s.timestamp < HOURS_24
  );
  const currentUserId = userIds[userIndex];
  const currentUser = currentUserId ? getUserById(users, currentUserId) : void 0;
  const userStories = currentUserId ? getStoriesByUser(activeStories, currentUserId) : [];
  const currentStory = userStories[storyIndex];
  reactExports.useEffect(() => {
    if (!currentStory) return;
    markStorySeen(currentStory.id);
  }, [currentStory, markStorySeen]);
  const doAdvance = reactExports.useCallback(
    (direction) => {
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
      navigate
    ]
  );
  reactExports.useEffect(() => {
    if (paused) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }
    startRef.current = Date.now() - elapsedRef.current;
    intervalRef.current = setInterval(() => {
      const elapsed = Date.now() - startRef.current;
      elapsedRef.current = elapsed;
      const pct = Math.min(elapsed / STORY_DURATION * 100, 100);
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
  const handleTap = reactExports.useCallback(
    (e) => {
      const { clientX, currentTarget } = e;
      const { left, width } = currentTarget.getBoundingClientRect();
      if (clientX - left < width / 2) {
        doAdvance("prev");
      } else {
        doAdvance("next");
      }
    },
    [doAdvance]
  );
  const handleKeyDown = reactExports.useCallback(
    (e) => {
      if (e.key === "ArrowRight" || e.key === " ") doAdvance("next");
      if (e.key === "ArrowLeft") doAdvance("prev");
      if (e.key === "Escape") onClose();
    },
    [doAdvance, onClose]
  );
  if (!currentStory || !currentUser) return null;
  const seenViewers = currentStory.seenBy.slice(0, 5).map((id) => getUserById(users, id)).filter((u) => Boolean(u));
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "fixed inset-0 z-50 bg-black",
      style: { touchAction: "none" },
      "data-ocid": "story-viewer",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "absolute inset-0",
            style: { opacity: fading ? 0 : 1, transition: "opacity 0.18s ease" },
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "img",
                {
                  src: currentStory.imageUrl,
                  alt: "Story",
                  className: "w-full h-full object-cover",
                  draggable: false
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "absolute inset-0",
                  style: {
                    background: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 28%, transparent 68%, rgba(0,0,0,0.65) 100%)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative z-10 px-3 pt-3 pb-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "mb-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            ProgressBars,
            {
              count: userStories.length,
              activeIdx: storyIndex,
              progress
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "rounded-full p-[2px]",
                  style: {
                    background: "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))"
                  },
                  children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-8 h-8", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      AvatarImage,
                      {
                        src: currentUser.avatarUrl,
                        alt: currentUser.displayName
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: currentUser.displayName[0] })
                  ] })
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white font-semibold text-sm font-display leading-tight", children: currentUser.displayName }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/65 text-xs", children: timeAgo(currentStory.timestamp) })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: (e) => {
                  e.stopPropagation();
                  onClose();
                },
                className: "p-2 rounded-full text-white hover:bg-white/20 transition-smooth",
                "aria-label": "Close story viewer",
                "data-ocid": "story-close",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(X, { size: 20 })
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            role: "button",
            tabIndex: 0,
            className: "absolute inset-0 z-20",
            onClick: handleTap,
            onKeyDown: handleKeyDown,
            onMouseDown: () => setPaused(true),
            onMouseUp: () => setPaused(false),
            onMouseLeave: () => setPaused(false),
            onTouchStart: () => setPaused(true),
            onTouchEnd: () => setPaused(false),
            "aria-label": "Story navigation: left half to go back, right half to advance",
            style: { cursor: "pointer" }
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute bottom-0 left-0 right-0 z-10 px-4 pb-10", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 15, className: "text-white/60 flex-shrink-0" }),
          seenViewers.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex -space-x-2", children: seenViewers.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            "img",
            {
              src: u.avatarUrl,
              alt: u.displayName,
              className: "w-6 h-6 rounded-full border-[1.5px] border-black object-cover"
            },
            u.id
          )) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-white/75 text-sm", children: [
            "Seen by",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white font-semibold", children: currentStory.seenBy.length }),
            " ",
            currentStory.seenBy.length === 1 ? "person" : "people"
          ] })
        ] }) })
      ]
    }
  );
}
function Stories() {
  const { users, stories, currentUser } = useStore();
  const [activeUserIdx, setActiveUserIdx] = reactExports.useState(null);
  const now = Date.now();
  const activeStories = stories.filter((s) => now - s.timestamp < HOURS_24);
  const usersWithStories = users.filter(
    (u) => activeStories.some((s) => s.userId === u.id)
  );
  const sortedUsers = [
    ...usersWithStories.filter((u) => u.id === (currentUser == null ? void 0 : currentUser.id)),
    ...usersWithStories.filter((u) => u.id !== (currentUser == null ? void 0 : currentUser.id))
  ];
  const userIds = sortedUsers.map((u) => u.id);
  function hasUnread(userId) {
    if (!currentUser) return true;
    return getStoriesByUser(activeStories, userId).some(
      (s) => !s.seenBy.includes(currentUser.id)
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
    activeUserIdx !== null && /* @__PURE__ */ jsxRuntimeExports.jsx(
      StoryViewer,
      {
        userIds,
        initialUserIndex: activeUserIdx,
        onClose: () => setActiveUserIdx(null)
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "min-h-screen bg-background pb-24",
        "data-ocid": "stories-page",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border-b border-border px-4 py-4 shadow-subtle", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "h1",
              {
                className: "text-2xl font-bold font-display",
                style: {
                  background: "var(--gradient-primary)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent"
                },
                children: "Stories"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mt-0.5", children: "Disappear after 24 hours" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 py-4 border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: "flex gap-4 overflow-x-auto pb-1",
              style: { scrollbarWidth: "none" },
              "data-ocid": "stories-list",
              children: sortedUsers.map((user, idx) => {
                const unread = hasUnread(user.id);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "button",
                  {
                    type: "button",
                    onClick: () => setActiveUserIdx(idx),
                    className: "flex flex-col items-center gap-1.5 flex-shrink-0 w-16 transition-smooth hover:scale-105 active:scale-95",
                    "data-ocid": `story-ring-${user.id}`,
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        "div",
                        {
                          className: "p-[2.5px] rounded-full",
                          style: {
                            background: unread ? "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))" : "rgba(255,255,255,0.15)"
                          },
                          children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-[2px] rounded-full bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-12 h-12", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx(
                              AvatarImage,
                              {
                                src: user.avatarUrl,
                                alt: user.displayName
                              }
                            ),
                            /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: user.displayName[0] })
                          ] }) })
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-foreground/80 font-medium truncate w-full text-center", children: user.id === (currentUser == null ? void 0 : currentUser.id) ? "You" : user.displayName.split(" ")[0] })
                    ]
                  },
                  user.id
                );
              })
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-4 py-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3", children: "Recent" }),
            sortedUsers.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "div",
              {
                className: "flex flex-col items-center justify-center py-20 text-center",
                "data-ocid": "stories-empty",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "div",
                    {
                      className: "w-16 h-16 rounded-full flex items-center justify-center mb-4",
                      style: { background: "var(--gradient-primary)" },
                      children: /* @__PURE__ */ jsxRuntimeExports.jsx(Eye, { size: 28, className: "text-white" })
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-foreground text-lg", children: "No stories yet" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1 max-w-[200px]", children: "Stories from your friends will appear here" })
                ]
              }
            ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 gap-3", children: sortedUsers.map((user, idx) => {
              const uStories = getStoriesByUser(activeStories, user.id);
              const latest = [...uStories].sort(
                (a, b) => b.timestamp - a.timestamp
              )[0];
              if (!latest) return null;
              const unread = hasUnread(user.id);
              return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "button",
                {
                  type: "button",
                  onClick: () => setActiveUserIdx(idx),
                  className: "relative rounded-2xl overflow-hidden aspect-[3/4] transition-smooth hover:scale-[1.03] active:scale-[0.97]",
                  "data-ocid": `story-preview-${user.id}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "img",
                      {
                        src: latest.imageUrl,
                        alt: `${user.displayName}'s story`,
                        className: "w-full h-full object-cover"
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0",
                        style: {
                          background: "linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.72) 100%)"
                        }
                      }
                    ),
                    unread && /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "absolute inset-0 rounded-2xl pointer-events-none",
                        style: {
                          boxShadow: "inset 0 0 0 2.5px oklch(0.62 0.27 315)"
                        }
                      }
                    ),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-2.5 left-2.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "div",
                      {
                        className: "p-[2px] rounded-full",
                        style: {
                          background: unread ? "linear-gradient(135deg, oklch(0.72 0.23 332), oklch(0.62 0.27 315))" : "rgba(255,255,255,0.4)"
                        },
                        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Avatar, { className: "w-7 h-7", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(
                            AvatarImage,
                            {
                              src: user.avatarUrl,
                              alt: user.displayName
                            }
                          ),
                          /* @__PURE__ */ jsxRuntimeExports.jsx(AvatarFallback, { children: user.displayName[0] })
                        ] })
                      }
                    ) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute bottom-0 left-0 right-0 p-3", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white text-xs font-semibold font-display truncate leading-tight", children: user.id === (currentUser == null ? void 0 : currentUser.id) ? "You" : user.displayName.split(" ")[0] }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-white/55 text-[10px] mt-0.5", children: timeAgo(latest.timestamp) }),
                      /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-white/45 text-[10px]", children: [
                        uStories.length,
                        " ",
                        uStories.length === 1 ? "story" : "stories"
                      ] })
                    ] })
                  ]
                },
                user.id
              );
            }) })
          ] })
        ]
      }
    )
  ] });
}
export {
  Stories as default
};

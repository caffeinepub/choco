import { c as createLucideIcon, u as useStore, r as reactExports, j as jsxRuntimeExports, e as useNavigate, f as getChatMessages, g as getUserById } from "./index-BpAoXy_I.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
];
const Users = createLucideIcon("users", __iconNode);
function formatTime(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 6e4);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}
function OnlineDot() {
  return (
    // bg-green-500 is intentional — universally understood semantic color for online status
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-background" })
  );
}
function ChatAvatar({ chat, users }) {
  if (chat.isGroup) {
    const memberAvatars = chat.participants.slice(0, 2).map((id) => getUserById(users, id)).filter(Boolean);
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-12 h-12 flex-shrink-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-12 h-12 rounded-full gradient-primary flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Users, { size: 22, className: "text-white" }) }),
      memberAvatars.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute -bottom-0.5 -right-0.5 flex", children: memberAvatars.map((u) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          src: u.avatarUrl,
          alt: u.displayName,
          className: "w-4 h-4 rounded-full border border-background -ml-1 first:ml-0"
        },
        u.id
      )) })
    ] });
  }
  const otherUserId = chat.participants.find((id) => id !== "u6") ?? chat.participants[0];
  const otherUser = getUserById(users, otherUserId);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-12 h-12 flex-shrink-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "img",
      {
        src: chat.avatarUrl ?? (otherUser == null ? void 0 : otherUser.avatarUrl) ?? "",
        alt: chat.name,
        className: "w-12 h-12 rounded-full object-cover border-2 border-border"
      }
    ),
    (otherUser == null ? void 0 : otherUser.isOnline) && /* @__PURE__ */ jsxRuntimeExports.jsx(OnlineDot, {})
  ] });
}
function ChatItem({ chat }) {
  const navigate = useNavigate();
  const users = useStore((s) => s.users);
  const messages = useStore((s) => s.messages);
  const currentUserId = useStore((s) => {
    var _a;
    return ((_a = s.currentUser) == null ? void 0 : _a.id) ?? "u6";
  });
  const chatMessages = getChatMessages(messages, chat.id);
  const lastMsg = chatMessages[chatMessages.length - 1];
  const hasUnread = chatMessages.some(
    (m) => m.senderId !== currentUserId && m.status !== "read"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick: () => navigate({ to: "/chat/$chatId", params: { chatId: chat.id } }),
      className: "w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 active:bg-muted/50 transition-smooth text-left",
      "data-ocid": `chat-item-${chat.id}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(ChatAvatar, { chat, users }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between mb-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "font-semibold text-sm text-foreground truncate max-w-[60%]", children: [
              chat.name,
              chat.isGroup && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "ml-1.5 text-[10px] font-normal text-muted-foreground", children: [
                chat.participants.length,
                " members"
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground flex-shrink-0", children: lastMsg ? formatTime(lastMsg.timestamp) : "" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[13px] text-muted-foreground truncate", children: chat.lastMessage ?? "No messages yet" }),
            hasUnread && /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "w-2.5 h-2.5 rounded-full flex-shrink-0",
                style: { background: "oklch(0.62 0.27 315)" }
              }
            )
          ] })
        ] })
      ]
    }
  );
}
function Chats() {
  const chats = useStore((s) => s.chats);
  const [query, setQuery] = reactExports.useState("");
  const filtered = chats.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase())
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col min-h-full", "data-ocid": "chats-page", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 pb-2 bg-card/60 sticky top-0 z-10 border-b border-border/40", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        Search,
        {
          size: 16,
          className: "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          placeholder: "Search conversations...",
          value: query,
          onChange: (e) => setQuery(e.target.value),
          className: "w-full bg-muted/60 rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth",
          "data-ocid": "chats-search"
        }
      )
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pt-3 pb-1", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-[11px] font-semibold uppercase tracking-widest text-muted-foreground", children: "Messages" }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 divide-y divide-border/30", children: filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-16 gap-3",
        "data-ocid": "chats-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-elevated", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Search, { size: 24, className: "text-white" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground font-semibold", children: "No chats found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Try a different search term" })
        ]
      }
    ) : filtered.map((chat) => /* @__PURE__ */ jsxRuntimeExports.jsx(ChatItem, { chat }, chat.id)) })
  ] });
}
export {
  Chats as default
};

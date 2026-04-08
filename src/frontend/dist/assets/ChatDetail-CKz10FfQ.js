import { c as createLucideIcon, h as useParams, i as useRouter, u as useStore, f as getChatMessages, r as reactExports, j as jsxRuntimeExports, g as getUserById } from "./index-BpAoXy_I.js";
import { A as ArrowLeft } from "./arrow-left-Cc7fMqhp.js";
import { A as AnimatePresence, m as motion } from "./proxy-C-LZKd3j.js";
import { S as Send } from "./send-A2PAbWYb.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M18 6 7 17l-5-5", key: "116fxf" }],
  ["path", { d: "m22 10-7.5 7.5L13 16", key: "ke71qq" }]
];
const CheckCheck = createLucideIcon("check-check", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]];
const Check = createLucideIcon("check", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M8 14s1.5 2 4 2 4-2 4-2", key: "1y1vjs" }],
  ["line", { x1: "9", x2: "9.01", y1: "9", y2: "9", key: "yxxnd0" }],
  ["line", { x1: "15", x2: "15.01", y1: "9", y2: "9", key: "1p4y9e" }]
];
const Smile = createLucideIcon("smile", __iconNode);
const EMOJIS = [
  "😀",
  "😂",
  "🥹",
  "😍",
  "🥰",
  "😎",
  "🤩",
  "😭",
  "🔥",
  "✨",
  "💕",
  "❤️",
  "💯",
  "🎉",
  "🙌",
  "👏",
  "🍫",
  "🌸",
  "💅",
  "🍷",
  "🎵",
  "🏄",
  "🌊",
  "😏",
  "🤣"
];
function formatMsgTime(ts) {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatDividerLabel(ts) {
  const d = new Date(ts);
  const today = /* @__PURE__ */ new Date();
  const isToday = d.getDate() === today.getDate() && d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear();
  if (isToday) return "Today";
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const isYesterday = d.getDate() === yesterday.getDate() && d.getMonth() === yesterday.getMonth() && d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return "Yesterday";
  return d.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric"
  });
}
function StatusIcon({ status }) {
  if (status === "read")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 13, className: "text-primary" });
  if (status === "delivered")
    return /* @__PURE__ */ jsxRuntimeExports.jsx(CheckCheck, { size: 13, className: "text-muted-foreground" });
  return /* @__PURE__ */ jsxRuntimeExports.jsx(Check, { size: 13, className: "text-muted-foreground" });
}
function MessageBubble({
  msg,
  isMine,
  senderName,
  senderAvatar,
  showSender
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 14 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.2, ease: "easeOut" },
      className: `flex items-end gap-2 mb-1 ${isMine ? "flex-row-reverse" : "flex-row"}`,
      children: [
        !isMine && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-7 h-7 flex-shrink-0 mb-1", children: showSender && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: senderAvatar,
            alt: senderName,
            className: "w-7 h-7 rounded-full object-cover border border-border"
          }
        ) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: `flex flex-col max-w-[72%] ${isMine ? "items-end" : "items-start"}`,
            children: [
              !isMine && showSender && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] font-semibold text-primary mb-0.5 px-1", children: senderName }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${isMine ? "gradient-primary text-white rounded-br-sm shadow-md" : "bg-secondary text-foreground rounded-bl-sm"}`,
                  children: msg.text
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: `flex items-center gap-1 mt-0.5 px-1 ${isMine ? "flex-row-reverse" : "flex-row"}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[10px] text-muted-foreground", children: formatMsgTime(msg.timestamp) }),
                    isMine && /* @__PURE__ */ jsxRuntimeExports.jsx(StatusIcon, { status: msg.status })
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
function TimeDivider({ label }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 my-3 px-2", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-[11px] text-muted-foreground font-medium px-2", children: label }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex-1 h-px bg-border/40" })
  ] });
}
function EmojiPicker({
  onSelect,
  onClose
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.9, y: 8 },
      animate: { opacity: 1, scale: 1, y: 0 },
      exit: { opacity: 0, scale: 0.9, y: 8 },
      transition: { duration: 0.15 },
      className: "absolute bottom-full left-0 mb-2 bg-card border border-border rounded-2xl shadow-elevated p-3 z-20",
      children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-5 gap-2", children: EMOJIS.map((emoji) => /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => {
            onSelect(emoji);
            onClose();
          },
          className: "w-9 h-9 flex items-center justify-center text-xl rounded-xl hover:bg-muted/60 active:scale-90 transition-smooth",
          children: emoji
        },
        emoji
      )) })
    }
  );
}
const TEN_MIN = 10 * 60 * 1e3;
function ChatDetail() {
  var _a;
  const { chatId } = useParams({ from: "/chat/$chatId" });
  const router = useRouter();
  const chats = useStore((s) => s.chats);
  const users = useStore((s) => s.users);
  const messages = useStore((s) => s.messages);
  const currentUser = useStore((s) => s.currentUser);
  const sendMessage = useStore((s) => s.sendMessage);
  const markMessagesRead = useStore((s) => s.markMessagesRead);
  const chat = chats.find((c) => c.id === chatId);
  const chatMessages = getChatMessages(messages, chatId);
  const [text, setText] = reactExports.useState("");
  const [showEmoji, setShowEmoji] = reactExports.useState(false);
  const bottomRef = reactExports.useRef(null);
  const inputRef = reactExports.useRef(null);
  reactExports.useEffect(() => {
    markMessagesRead(chatId);
  }, [chatId, markMessagesRead]);
  reactExports.useEffect(() => {
    var _a2;
    (_a2 = bottomRef.current) == null ? void 0 : _a2.scrollIntoView({ behavior: "instant" });
  }, []);
  const prevMsgCountRef = reactExports.useRef(chatMessages.length);
  if (chatMessages.length !== prevMsgCountRef.current) {
    prevMsgCountRef.current = chatMessages.length;
    (_a = bottomRef.current) == null ? void 0 : _a.scrollIntoView({ behavior: "smooth" });
  }
  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(chatId, trimmed);
    setText("");
    setShowEmoji(false);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };
  if (!chat) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full py-16 gap-3", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Chat not found" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "button",
        {
          type: "button",
          onClick: () => router.history.back(),
          className: "text-primary text-sm font-semibold",
          children: "Go back"
        }
      )
    ] });
  }
  const otherUserId = chat.participants.find(
    (id) => id !== ((currentUser == null ? void 0 : currentUser.id) ?? "u6")
  );
  const otherUser = otherUserId ? getUserById(users, otherUserId) : null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col h-[calc(100vh-112px)]",
      "data-ocid": "chat-detail",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 px-3 py-3 bg-card border-b border-border/50 shadow-subtle flex-shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              type: "button",
              onClick: () => router.history.back(),
              className: "p-1.5 rounded-xl hover:bg-muted/50 transition-smooth text-foreground",
              "aria-label": "Back",
              "data-ocid": "chat-back",
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { size: 20 })
            }
          ),
          chat.isGroup ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-9 h-9 rounded-full gradient-primary flex items-center justify-center flex-shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-white text-sm font-bold", children: chat.name.slice(0, 1) }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative flex-shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: chat.avatarUrl ?? (otherUser == null ? void 0 : otherUser.avatarUrl) ?? "",
                alt: chat.name,
                className: "w-9 h-9 rounded-full object-cover border border-border"
              }
            ),
            (otherUser == null ? void 0 : otherUser.isOnline) && // bg-green-500 is intentional — universally understood semantic color for online status
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-card" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-sm text-foreground truncate", children: chat.name }),
            chat.isGroup ? /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-[11px] text-muted-foreground", children: [
              chat.participants.length,
              " members"
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: `text-[11px] font-medium ${(otherUser == null ? void 0 : otherUser.isOnline) ? "text-green-500" : "text-muted-foreground"}`,
                children: (otherUser == null ? void 0 : otherUser.isOnline) ? "Online" : "Offline"
              }
            )
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "flex-1 overflow-y-auto px-3 py-4",
            style: { scrollbarWidth: "none" },
            "data-ocid": "messages-list",
            children: [
              chatMessages.map((msg, idx) => {
                const prevMsg = chatMessages[idx - 1];
                const showDivider = !prevMsg || msg.timestamp - prevMsg.timestamp > TEN_MIN;
                const isMine = msg.senderId === ((currentUser == null ? void 0 : currentUser.id) ?? "u6");
                const sender = getUserById(users, msg.senderId);
                const showSender = !isMine && (chat.isGroup || idx === 0) && msg.senderId !== (prevMsg == null ? void 0 : prevMsg.senderId);
                return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { "data-ocid": `msg-${msg.id}`, children: [
                  showDivider && /* @__PURE__ */ jsxRuntimeExports.jsx(TimeDivider, { label: formatDividerLabel(msg.timestamp) }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    MessageBubble,
                    {
                      msg,
                      isMine,
                      senderName: (sender == null ? void 0 : sender.displayName) ?? "",
                      senderAvatar: (sender == null ? void 0 : sender.avatarUrl) ?? "",
                      showSender
                    }
                  )
                ] }, msg.id);
              }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { ref: bottomRef })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-shrink-0 px-3 py-2.5 bg-card border-t border-border/50 relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(AnimatePresence, { children: showEmoji && /* @__PURE__ */ jsxRuntimeExports.jsx(
            EmojiPicker,
            {
              onSelect: (emoji) => {
                var _a2;
                setText((t) => t + emoji);
                (_a2 = inputRef.current) == null ? void 0 : _a2.focus();
              },
              onClose: () => setShowEmoji(false)
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: () => setShowEmoji((v) => !v),
                className: `p-2 rounded-xl flex-shrink-0 transition-smooth ${showEmoji ? "gradient-primary text-white shadow-md" : "text-muted-foreground hover:text-foreground hover:bg-muted/50"}`,
                "aria-label": "Toggle emoji picker",
                "data-ocid": "emoji-picker-toggle",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Smile, { size: 20 })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "input",
              {
                ref: inputRef,
                type: "text",
                placeholder: "Message...",
                value: text,
                onChange: (e) => setText(e.target.value),
                onKeyDown: handleKeyDown,
                className: "flex-1 bg-muted/50 rounded-2xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth min-w-0",
                "data-ocid": "message-input"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                onClick: handleSend,
                disabled: !text.trim(),
                className: "w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center gradient-primary text-white shadow-md disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-smooth",
                "aria-label": "Send message",
                "data-ocid": "send-message",
                children: /* @__PURE__ */ jsxRuntimeExports.jsx(Send, { size: 17 })
              }
            )
          ] })
        ] })
      ]
    }
  );
}
export {
  ChatDetail as default
};

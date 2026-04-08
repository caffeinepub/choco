import { getChatMessages, getUserById, useStore } from "@/store";
import type { Message, MessageStatus } from "@/types";
import { useParams, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Check, CheckCheck, Send, Smile } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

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
  "🤣",
];

function formatMsgTime(ts: number): string {
  return new Date(ts).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDividerLabel(ts: number): string {
  const d = new Date(ts);
  const today = new Date();
  const isToday =
    d.getDate() === today.getDate() &&
    d.getMonth() === today.getMonth() &&
    d.getFullYear() === today.getFullYear();
  if (isToday) return "Today";
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const isYesterday =
    d.getDate() === yesterday.getDate() &&
    d.getMonth() === yesterday.getMonth() &&
    d.getFullYear() === yesterday.getFullYear();
  if (isYesterday) return "Yesterday";
  return d.toLocaleDateString([], {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}

function StatusIcon({ status }: { status: MessageStatus }) {
  if (status === "read")
    return <CheckCheck size={13} className="text-primary" />;
  if (status === "delivered")
    return <CheckCheck size={13} className="text-muted-foreground" />;
  return <Check size={13} className="text-muted-foreground" />;
}

interface BubbleProps {
  msg: Message;
  isMine: boolean;
  senderName: string;
  senderAvatar: string;
  showSender: boolean;
}

function MessageBubble({
  msg,
  isMine,
  senderName,
  senderAvatar,
  showSender,
}: BubbleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={`flex items-end gap-2 mb-1 ${isMine ? "flex-row-reverse" : "flex-row"}`}
    >
      {!isMine && (
        <div className="w-7 h-7 flex-shrink-0 mb-1">
          {showSender && (
            <img
              src={senderAvatar}
              alt={senderName}
              className="w-7 h-7 rounded-full object-cover border border-border"
            />
          )}
        </div>
      )}

      <div
        className={`flex flex-col max-w-[72%] ${isMine ? "items-end" : "items-start"}`}
      >
        {!isMine && showSender && (
          <span className="text-[11px] font-semibold text-primary mb-0.5 px-1">
            {senderName}
          </span>
        )}
        <div
          className={`px-3.5 py-2 rounded-2xl text-sm leading-relaxed ${
            isMine
              ? "gradient-primary text-white rounded-br-sm shadow-md"
              : "bg-secondary text-foreground rounded-bl-sm"
          }`}
        >
          {msg.text}
        </div>
        <div
          className={`flex items-center gap-1 mt-0.5 px-1 ${isMine ? "flex-row-reverse" : "flex-row"}`}
        >
          <span className="text-[10px] text-muted-foreground">
            {formatMsgTime(msg.timestamp)}
          </span>
          {isMine && <StatusIcon status={msg.status} />}
        </div>
      </div>
    </motion.div>
  );
}

function TimeDivider({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 my-3 px-2">
      <div className="flex-1 h-px bg-border/40" />
      <span className="text-[11px] text-muted-foreground font-medium px-2">
        {label}
      </span>
      <div className="flex-1 h-px bg-border/40" />
    </div>
  );
}

function EmojiPicker({
  onSelect,
  onClose,
}: {
  onSelect: (emoji: string) => void;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 8 }}
      transition={{ duration: 0.15 }}
      className="absolute bottom-full left-0 mb-2 bg-card border border-border rounded-2xl shadow-elevated p-3 z-20"
    >
      <div className="grid grid-cols-5 gap-2">
        {EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => {
              onSelect(emoji);
              onClose();
            }}
            className="w-9 h-9 flex items-center justify-center text-xl rounded-xl hover:bg-muted/60 active:scale-90 transition-smooth"
          >
            {emoji}
          </button>
        ))}
      </div>
    </motion.div>
  );
}

const TEN_MIN = 10 * 60 * 1000;

export default function ChatDetail() {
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

  const [text, setText] = useState("");
  const [showEmoji, setShowEmoji] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    markMessagesRead(chatId);
  }, [chatId, markMessagesRead]);

  // Auto-scroll to bottom on load
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "instant" });
  }, []);

  // Scroll on new message — track previous count via ref to avoid lint warning
  const prevMsgCountRef = useRef(chatMessages.length);
  if (chatMessages.length !== prevMsgCountRef.current) {
    prevMsgCountRef.current = chatMessages.length;
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(chatId, trimmed);
    setText("");
    setShowEmoji(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!chat) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-16 gap-3">
        <p className="text-muted-foreground">Chat not found</p>
        <button
          type="button"
          onClick={() => router.history.back()}
          className="text-primary text-sm font-semibold"
        >
          Go back
        </button>
      </div>
    );
  }

  const otherUserId = chat.participants.find(
    (id) => id !== (currentUser?.id ?? "u6"),
  );
  const otherUser = otherUserId ? getUserById(users, otherUserId) : null;

  return (
    <div
      className="flex flex-col h-[calc(100vh-112px)]"
      data-ocid="chat-detail"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-3 py-3 bg-card border-b border-border/50 shadow-subtle flex-shrink-0">
        <button
          type="button"
          onClick={() => router.history.back()}
          className="p-1.5 rounded-xl hover:bg-muted/50 transition-smooth text-foreground"
          aria-label="Back"
          data-ocid="chat-back"
        >
          <ArrowLeft size={20} />
        </button>

        {chat.isGroup ? (
          <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center flex-shrink-0">
            <span className="text-white text-sm font-bold">
              {chat.name.slice(0, 1)}
            </span>
          </div>
        ) : (
          <div className="relative flex-shrink-0">
            <img
              src={chat.avatarUrl ?? otherUser?.avatarUrl ?? ""}
              alt={chat.name}
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
            {otherUser?.isOnline && (
              // bg-green-500 is intentional — universally understood semantic color for online status
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-green-500 border-2 border-card" />
            )}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <p className="font-semibold text-sm text-foreground truncate">
            {chat.name}
          </p>
          {chat.isGroup ? (
            <p className="text-[11px] text-muted-foreground">
              {chat.participants.length} members
            </p>
          ) : (
            <p
              className={`text-[11px] font-medium ${otherUser?.isOnline ? "text-green-500" : "text-muted-foreground"}`}
              // text-green-500 is intentional — universally understood semantic color for online status
            >
              {otherUser?.isOnline ? "Online" : "Offline"}
            </p>
          )}
        </div>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto px-3 py-4"
        style={{ scrollbarWidth: "none" }}
        data-ocid="messages-list"
      >
        {chatMessages.map((msg, idx) => {
          const prevMsg = chatMessages[idx - 1];
          const showDivider =
            !prevMsg || msg.timestamp - prevMsg.timestamp > TEN_MIN;
          const isMine = msg.senderId === (currentUser?.id ?? "u6");
          const sender = getUserById(users, msg.senderId);
          const showSender =
            !isMine &&
            (chat.isGroup || idx === 0) &&
            msg.senderId !== prevMsg?.senderId;

          return (
            <div key={msg.id} data-ocid={`msg-${msg.id}`}>
              {showDivider && (
                <TimeDivider label={formatDividerLabel(msg.timestamp)} />
              )}
              <MessageBubble
                msg={msg}
                isMine={isMine}
                senderName={sender?.displayName ?? ""}
                senderAvatar={sender?.avatarUrl ?? ""}
                showSender={showSender}
              />
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input area */}
      <div className="flex-shrink-0 px-3 py-2.5 bg-card border-t border-border/50 relative">
        <AnimatePresence>
          {showEmoji && (
            <EmojiPicker
              onSelect={(emoji) => {
                setText((t) => t + emoji);
                inputRef.current?.focus();
              }}
              onClose={() => setShowEmoji(false)}
            />
          )}
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowEmoji((v) => !v)}
            className={`p-2 rounded-xl flex-shrink-0 transition-smooth ${
              showEmoji
                ? "gradient-primary text-white shadow-md"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
            aria-label="Toggle emoji picker"
            data-ocid="emoji-picker-toggle"
          >
            <Smile size={20} />
          </button>

          <input
            ref={inputRef}
            type="text"
            placeholder="Message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-muted/50 rounded-2xl px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth min-w-0"
            data-ocid="message-input"
          />

          <button
            type="button"
            onClick={handleSend}
            disabled={!text.trim()}
            className="w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center gradient-primary text-white shadow-md disabled:opacity-40 disabled:cursor-not-allowed active:scale-95 transition-smooth"
            aria-label="Send message"
            data-ocid="send-message"
          >
            <Send size={17} />
          </button>
        </div>
      </div>
    </div>
  );
}

import { getChatMessages, getUserById, useStore } from "@/store";
import type { Chat } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import { Search, Users } from "lucide-react";
import { useState } from "react";

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

function OnlineDot() {
  return (
    // bg-green-500 is intentional — universally understood semantic color for online status
    <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
  );
}

type UsersArray = ReturnType<typeof useStore.getState>["users"];

function ChatAvatar({ chat, users }: { chat: Chat; users: UsersArray }) {
  if (chat.isGroup) {
    const memberAvatars = chat.participants
      .slice(0, 2)
      .map((id) => getUserById(users, id))
      .filter(Boolean);
    return (
      <div className="relative w-12 h-12 flex-shrink-0">
        <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
          <Users size={22} className="text-white" />
        </div>
        {memberAvatars.length > 0 && (
          <div className="absolute -bottom-0.5 -right-0.5 flex">
            {memberAvatars.map((u) => (
              <img
                key={u!.id}
                src={u!.avatarUrl}
                alt={u!.displayName}
                className="w-4 h-4 rounded-full border border-background -ml-1 first:ml-0"
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  const otherUserId =
    chat.participants.find((id) => id !== "u6") ?? chat.participants[0];
  const otherUser = getUserById(users, otherUserId);

  return (
    <div className="relative w-12 h-12 flex-shrink-0">
      <img
        src={chat.avatarUrl ?? otherUser?.avatarUrl ?? ""}
        alt={chat.name}
        className="w-12 h-12 rounded-full object-cover border-2 border-border"
      />
      {otherUser?.isOnline && <OnlineDot />}
    </div>
  );
}

function ChatItem({ chat }: { chat: Chat }) {
  const navigate = useNavigate();
  const users = useStore((s) => s.users);
  const messages = useStore((s) => s.messages);
  const currentUserId = useStore((s) => s.currentUser?.id ?? "u6");
  const chatMessages = getChatMessages(messages, chat.id);
  const lastMsg = chatMessages[chatMessages.length - 1];
  const hasUnread = chatMessages.some(
    (m) => m.senderId !== currentUserId && m.status !== "read",
  );

  return (
    <button
      type="button"
      onClick={() =>
        navigate({ to: "/chat/$chatId", params: { chatId: chat.id } })
      }
      className="w-full flex items-center gap-3 px-4 py-3 hover:bg-muted/30 active:bg-muted/50 transition-smooth text-left"
      data-ocid={`chat-item-${chat.id}`}
    >
      <ChatAvatar chat={chat} users={users} />

      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-0.5">
          <span className="font-semibold text-sm text-foreground truncate max-w-[60%]">
            {chat.name}
            {chat.isGroup && (
              <span className="ml-1.5 text-[10px] font-normal text-muted-foreground">
                {chat.participants.length} members
              </span>
            )}
          </span>
          <span className="text-[11px] text-muted-foreground flex-shrink-0">
            {lastMsg ? formatTime(lastMsg.timestamp) : ""}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[13px] text-muted-foreground truncate">
            {chat.lastMessage ?? "No messages yet"}
          </p>
          {hasUnread && (
            <span
              className="w-2.5 h-2.5 rounded-full flex-shrink-0"
              style={{ background: "oklch(0.62 0.27 315)" }}
            />
          )}
        </div>
      </div>
    </button>
  );
}

export default function Chats() {
  const chats = useStore((s) => s.chats);
  const [query, setQuery] = useState("");

  const filtered = chats.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="flex flex-col min-h-full" data-ocid="chats-page">
      {/* Search bar */}
      <div className="px-4 pt-3 pb-2 bg-card/60 sticky top-0 z-10 border-b border-border/40">
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="text"
            placeholder="Search conversations..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-muted/60 rounded-xl pl-9 pr-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground border border-border/40 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-smooth"
            data-ocid="chats-search"
          />
        </div>
      </div>

      {/* Section label */}
      <div className="px-4 pt-3 pb-1">
        <p className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
          Messages
        </p>
      </div>

      {/* Chat list */}
      <div className="flex-1 divide-y divide-border/30">
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-16 gap-3"
            data-ocid="chats-empty"
          >
            <div className="w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-elevated">
              <Search size={24} className="text-white" />
            </div>
            <p className="text-foreground font-semibold">No chats found</p>
            <p className="text-muted-foreground text-sm">
              Try a different search term
            </p>
          </div>
        ) : (
          filtered.map((chat) => <ChatItem key={chat.id} chat={chat} />)
        )}
      </div>
    </div>
  );
}

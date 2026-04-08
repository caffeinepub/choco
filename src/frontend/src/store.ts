import { create } from "zustand";
import {
  MOCK_CHATS,
  MOCK_COMMENTS,
  MOCK_MESSAGES,
  MOCK_POSTS,
  MOCK_STORIES,
  MOCK_USERS,
} from "./mockData";
import type { Chat, Comment, Message, Post, Story, User } from "./types";

interface AppState {
  // Auth
  currentUser: User | null;
  isAuthenticated: boolean;

  // Data
  users: User[];
  posts: Post[];
  stories: Story[];
  chats: Chat[];
  messages: Message[];
  comments: Comment[];

  // UI state
  likedPosts: Set<string>;
  followedUsers: Set<string>;

  // Auth actions
  login: (username: string) => boolean;
  logout: () => void;
  register: (username: string, displayName: string) => boolean;

  // Post actions
  likePost: (postId: string) => void;
  addPost: (post: Post) => void;
  addComment: (comment: Comment) => void;

  // Follow actions
  toggleFollow: (userId: string) => void;

  // Message actions
  sendMessage: (chatId: string, text: string) => void;
  markMessagesRead: (chatId: string) => void;

  // Story actions
  markStorySeen: (storyId: string) => void;

  // Profile actions
  updateProfile: (
    fields: Partial<Pick<User, "displayName" | "bio" | "avatarUrl">>,
  ) => void;
}

export const useStore = create<AppState>((set, get) => ({
  currentUser: null,
  isAuthenticated: false,
  users: MOCK_USERS,
  posts: MOCK_POSTS,
  stories: MOCK_STORIES,
  chats: MOCK_CHATS,
  messages: MOCK_MESSAGES,
  comments: MOCK_COMMENTS,
  likedPosts: new Set<string>(),
  followedUsers: new Set<string>(["u1", "u2", "u3"]),

  login: (username: string) => {
    const user = MOCK_USERS.find(
      (u) => u.username === username || u.id === "u6",
    );
    if (user || username === "demo") {
      const loginUser = user ?? MOCK_USERS.find((u) => u.id === "u6")!;
      set({ currentUser: loginUser, isAuthenticated: true });
      return true;
    }
    return false;
  },

  logout: () => {
    set({ currentUser: null, isAuthenticated: false });
  },

  register: (username: string, displayName: string) => {
    const newUser: User = {
      id: "u6",
      username,
      displayName,
      bio: "🍫 New to Choco!",
      avatarUrl: `https://api.dicebear.com/7.x/adventurer/svg?seed=${username}&backgroundColor=ffdfbf`,
      followersCount: 0,
      followingCount: 0,
      isOnline: true,
    };
    set({ currentUser: newUser, isAuthenticated: true });
    return true;
  },

  likePost: (postId: string) => {
    const { likedPosts, posts } = get();
    const newLiked = new Set(likedPosts);
    const isLiked = newLiked.has(postId);
    if (isLiked) {
      newLiked.delete(postId);
    } else {
      newLiked.add(postId);
    }
    const updatedPosts = posts.map((p) =>
      p.id === postId
        ? { ...p, likesCount: p.likesCount + (isLiked ? -1 : 1) }
        : p,
    );
    set({ likedPosts: newLiked, posts: updatedPosts });
  },

  addPost: (post: Post) => {
    set((state) => ({ posts: [post, ...state.posts] }));
  },

  addComment: (comment: Comment) => {
    set((state) => ({
      comments: [...state.comments, comment],
      posts: state.posts.map((p) =>
        p.id === comment.postId
          ? { ...p, commentsCount: p.commentsCount + 1 }
          : p,
      ),
    }));
  },

  toggleFollow: (userId: string) => {
    const { followedUsers } = get();
    const newFollowed = new Set(followedUsers);
    if (newFollowed.has(userId)) {
      newFollowed.delete(userId);
    } else {
      newFollowed.add(userId);
    }
    set({ followedUsers: newFollowed });
  },

  sendMessage: (chatId: string, text: string) => {
    const { currentUser, messages, chats } = get();
    if (!currentUser) return;
    const newMsg: Message = {
      id: `msg_${Date.now()}`,
      chatId,
      senderId: currentUser.id,
      text,
      status: "sent",
      timestamp: Date.now(),
    };
    const updatedChats = chats.map((c) =>
      c.id === chatId ? { ...c, lastMessage: text } : c,
    );
    set({ messages: [...messages, newMsg], chats: updatedChats });
  },

  markMessagesRead: (chatId: string) => {
    set((state) => ({
      messages: state.messages.map((m) =>
        m.chatId === chatId && m.senderId !== state.currentUser?.id
          ? { ...m, status: "read" as const }
          : m,
      ),
    }));
  },

  markStorySeen: (storyId: string) => {
    const { currentUser, stories } = get();
    if (!currentUser) return;
    set({
      stories: stories.map((s) =>
        s.id === storyId && !s.seenBy.includes(currentUser.id)
          ? { ...s, seenBy: [...s.seenBy, currentUser.id] }
          : s,
      ),
    });
  },

  updateProfile: (fields) => {
    const { currentUser, users } = get();
    if (!currentUser) return;
    const updated = { ...currentUser, ...fields };
    set({
      currentUser: updated,
      users: users.map((u) => (u.id === currentUser.id ? updated : u)),
    });
  },
}));

// Selectors
export const getUserById = (users: User[], id: string) =>
  users.find((u) => u.id === id);

export const getChatMessages = (messages: Message[], chatId: string) =>
  messages
    .filter((m) => m.chatId === chatId)
    .sort((a, b) => a.timestamp - b.timestamp);

export const getStoriesByUser = (stories: Story[], userId: string) =>
  stories.filter((s) => s.userId === userId);

export const getPostComments = (comments: Comment[], postId: string) =>
  comments
    .filter((c) => c.postId === postId)
    .sort((a, b) => a.timestamp - b.timestamp);

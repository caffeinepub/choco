export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatarUrl: string;
  followersCount: number;
  followingCount: number;
  isOnline: boolean;
}

export interface Post {
  id: string;
  userId: string;
  imageUrl: string;
  caption: string;
  likesCount: number;
  commentsCount: number;
  timestamp: number;
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  text: string;
  timestamp: number;
}

export interface Story {
  id: string;
  userId: string;
  imageUrl: string;
  timestamp: number;
  seenBy: string[];
}

export type MessageStatus = "sent" | "delivered" | "read";

export interface Message {
  id: string;
  chatId: string;
  senderId: string;
  text: string;
  status: MessageStatus;
  timestamp: number;
}

export interface Chat {
  id: string;
  name: string;
  participants: string[];
  lastMessage: string | null;
  isGroup: boolean;
  avatarUrl?: string;
}

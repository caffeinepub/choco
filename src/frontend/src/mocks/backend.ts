import type { backendInterface, Chat, Message, Post, Story, User } from "../backend";
import { MessageStatus } from "../backend";

const sampleUsers: User[] = [
  {
    id: "user1",
    username: "choco_lover",
    displayName: "Choco Lover",
    bio: "🍫 Sweet vibes only",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=choco1",
    followersCount: BigInt(1234),
    followingCount: BigInt(567),
    isOnline: true,
  },
  {
    id: "user2",
    username: "pink_dreams",
    displayName: "Pink Dreams",
    bio: "✨ Living in pink",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=choco2",
    followersCount: BigInt(8901),
    followingCount: BigInt(345),
    isOnline: false,
  },
  {
    id: "user3",
    username: "sweetie_pie",
    displayName: "Sweetie Pie",
    bio: "🌸 Spreading joy",
    avatarUrl: "https://api.dicebear.com/7.x/adventurer/svg?seed=choco3",
    followersCount: BigInt(420),
    followingCount: BigInt(210),
    isOnline: true,
  },
];

const samplePosts: Post[] = [
  {
    id: "post1",
    userId: "user1",
    imageUrl: "https://picsum.photos/seed/choco1/400/400",
    caption: "Life is sweeter with chocolate 🍫💕",
    likesCount: BigInt(342),
    commentsCount: BigInt(28),
    timestamp: BigInt(Date.now() - 3600000),
  },
  {
    id: "post2",
    userId: "user2",
    imageUrl: "https://picsum.photos/seed/choco2/400/400",
    caption: "Pink skies and good vibes ✨🌸",
    likesCount: BigInt(891),
    commentsCount: BigInt(56),
    timestamp: BigInt(Date.now() - 7200000),
  },
  {
    id: "post3",
    userId: "user3",
    imageUrl: "https://picsum.photos/seed/choco3/400/400",
    caption: "Sweet moments captured forever 💖",
    likesCount: BigInt(127),
    commentsCount: BigInt(14),
    timestamp: BigInt(Date.now() - 10800000),
  },
];

const sampleStories: Story[] = [
  {
    id: "story1",
    userId: "user1",
    imageUrl: "https://picsum.photos/seed/story1/300/500",
    seenBy: [],
    timestamp: BigInt(Date.now() - 1800000),
  },
  {
    id: "story2",
    userId: "user2",
    imageUrl: "https://picsum.photos/seed/story2/300/500",
    seenBy: ["user1"],
    timestamp: BigInt(Date.now() - 3600000),
  },
  {
    id: "story3",
    userId: "user3",
    imageUrl: "https://picsum.photos/seed/story3/300/500",
    seenBy: [],
    timestamp: BigInt(Date.now() - 5400000),
  },
];

const sampleChats: Chat[] = [
  {
    id: "chat1",
    participants: ["user1", "user2"],
    isGroup: false,
    name: "Pink Dreams",
    lastMessage: "Hey! How are you? 💕",
  },
  {
    id: "chat2",
    participants: ["user1", "user3"],
    isGroup: false,
    name: "Sweetie Pie",
    lastMessage: "Did you see the new post? 😍",
  },
  {
    id: "chat3",
    participants: ["user1", "user2", "user3"],
    isGroup: true,
    name: "Choco Squad 🍫",
    lastMessage: "Group hangout this weekend!",
  },
];

const sampleMessages: Message[] = [
  {
    id: "msg1",
    chatId: "chat1",
    senderId: "user2",
    text: "Hey! How are you? 💕",
    status: MessageStatus.read,
    timestamp: BigInt(Date.now() - 1800000),
  },
  {
    id: "msg2",
    chatId: "chat1",
    senderId: "user1",
    text: "I'm great! Just posted something new 🌸",
    status: MessageStatus.delivered,
    timestamp: BigInt(Date.now() - 900000),
  },
  {
    id: "msg3",
    chatId: "chat1",
    senderId: "user2",
    text: "Looks amazing! Love the pink vibes ✨",
    status: MessageStatus.sent,
    timestamp: BigInt(Date.now() - 300000),
  },
];

export const mockBackend: backendInterface = {
  ping: async () => "pong",
  getUsers: async () => sampleUsers,
  getPosts: async () => samplePosts,
  getStories: async () => sampleStories,
  getChats: async () => sampleChats,
  getMessages: async (_chatId: string) => sampleMessages,
};

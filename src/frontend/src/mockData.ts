import type { Chat, Comment, Message, Post, Story, User } from "./types";

const now = Date.now();
const hour = 3600000;

export const MOCK_USERS: User[] = [
  {
    id: "u1",
    username: "aaliyah_c",
    displayName: "Aaliyah Chen",
    bio: "✨ Living my best life | 📸 Photographer | 🌸 Pink is a lifestyle",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=aaliyah&backgroundColor=ffdfbf",
    followersCount: 12400,
    followingCount: 842,
    isOnline: true,
  },
  {
    id: "u2",
    username: "leo.vibes",
    displayName: "Leo King",
    bio: "🎵 Music producer | 🔥 Creating energy every day",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=leo&backgroundColor=b6e3f4",
    followersCount: 8920,
    followingCount: 503,
    isOnline: true,
  },
  {
    id: "u3",
    username: "sarah.bloom",
    displayName: "Sarah Bloom",
    bio: "🌺 Florals & Fashion | 🍦 Dessert enthusiast | ✈️ Wanderlust",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=sarah&backgroundColor=ffd5dc",
    followersCount: 21000,
    followingCount: 1200,
    isOnline: false,
  },
  {
    id: "u4",
    username: "jackson_b",
    displayName: "Jackson Briggs",
    bio: "🏄 Surfer | 🎨 Digital artist | Making waves",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=jackson&backgroundColor=c0aede",
    followersCount: 5300,
    followingCount: 678,
    isOnline: true,
  },
  {
    id: "u5",
    username: "elena.rose",
    displayName: "Elena Rosé",
    bio: "🍷 Wine lover | 🌹 Always in bloom | 💄 Beauty & Lifestyle",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=elena&backgroundColor=d1d4f9",
    followersCount: 15600,
    followingCount: 920,
    isOnline: false,
  },
  {
    id: "u6",
    username: "me",
    displayName: "You",
    bio: "🍫 Choco lover | Connecting with the world",
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=you&backgroundColor=ffdfbf",
    followersCount: 342,
    followingCount: 215,
    isOnline: true,
  },
];

export const MOCK_POSTS: Post[] = [
  {
    id: "p1",
    userId: "u1",
    imageUrl:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=600&q=80",
    caption: "Birthday vibes! 🎂🎈 #party #choco",
    likesCount: 128,
    commentsCount: 34,
    timestamp: now - 2 * hour,
  },
  {
    id: "p2",
    userId: "u2",
    imageUrl:
      "https://images.unsplash.com/photo-1501386761578-eaa54b915b8a?w=600&q=80",
    caption: "Unbelievable energy at the show tonight! 🎵🔥",
    likesCount: 91,
    commentsCount: 17,
    timestamp: now - 3 * hour,
  },
  {
    id: "p3",
    userId: "u3",
    imageUrl:
      "https://images.unsplash.com/photo-1487530811015-780bba9c4f89?w=600&q=80",
    caption: "Sunday morning blooms 🌸✨ #florals #aesthetic",
    likesCount: 256,
    commentsCount: 42,
    timestamp: now - 5 * hour,
  },
  {
    id: "p4",
    userId: "u4",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&q=80",
    caption: "Catching waves and good vibes 🏄‍♂️🌊",
    likesCount: 74,
    commentsCount: 9,
    timestamp: now - 7 * hour,
  },
  {
    id: "p5",
    userId: "u5",
    imageUrl:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&q=80",
    caption: "Golden hour rosé 🍷✨ #lifestyle #vibes",
    likesCount: 312,
    commentsCount: 58,
    timestamp: now - 9 * hour,
  },
  {
    id: "p6",
    userId: "u1",
    imageUrl:
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&q=80",
    caption: "New look, same energy 💄🌸 #beauty #selfcare",
    likesCount: 198,
    commentsCount: 29,
    timestamp: now - 12 * hour,
  },
  {
    id: "p7",
    userId: "u2",
    imageUrl:
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80",
    caption: "Studio sessions all day 🎹🎵 #music #producer",
    likesCount: 63,
    commentsCount: 11,
    timestamp: now - 15 * hour,
  },
  {
    id: "p8",
    userId: "u3",
    imageUrl:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600&q=80",
    caption: "Pink fits only 🛍️💕 #fashion #ootd",
    likesCount: 445,
    commentsCount: 67,
    timestamp: now - 18 * hour,
  },
  {
    id: "p9",
    userId: "u4",
    imageUrl:
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&q=80",
    caption: "Latest digital piece — 'Neon Dreams' 🎨✨",
    likesCount: 122,
    commentsCount: 24,
    timestamp: now - 20 * hour,
  },
  {
    id: "p10",
    userId: "u5",
    imageUrl:
      "https://images.unsplash.com/photo-1452860606245-08befc0ff44b?w=600&q=80",
    caption: "City lights and coffee nights ☕🌃",
    likesCount: 187,
    commentsCount: 33,
    timestamp: now - 22 * hour,
  },
  {
    id: "p11",
    userId: "u1",
    imageUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&q=80",
    caption: "Feeling cute, might delete later 😄🌸 #photooftheday",
    likesCount: 531,
    commentsCount: 76,
    timestamp: now - 26 * hour,
  },
  {
    id: "p12",
    userId: "u2",
    imageUrl:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=600&q=80",
    caption: "New track dropping this Friday 🎧🔥 #music #newrelease",
    likesCount: 204,
    commentsCount: 38,
    timestamp: now - 30 * hour,
  },
  {
    id: "p13",
    userId: "u3",
    imageUrl:
      "https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80",
    caption: "Paris was a dream 🗼💫 #travel #wanderlust",
    likesCount: 892,
    commentsCount: 134,
    timestamp: now - 36 * hour,
  },
  {
    id: "p14",
    userId: "u4",
    imageUrl:
      "https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?w=600&q=80",
    caption: "Sunset session 🌅🏄 #surf #ocean",
    likesCount: 156,
    commentsCount: 21,
    timestamp: now - 42 * hour,
  },
  {
    id: "p15",
    userId: "u5",
    imageUrl:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&q=80",
    caption: "Dinner date with the crew 🍽️✨ #foodie #friends",
    likesCount: 267,
    commentsCount: 44,
    timestamp: now - 48 * hour,
  },
];

export const MOCK_COMMENTS: Comment[] = [
  {
    id: "c1",
    postId: "p1",
    userId: "u2",
    text: "Happy birthday!! 🎂🔥",
    timestamp: now - 1.5 * hour,
  },
  {
    id: "c2",
    postId: "p1",
    userId: "u3",
    text: "You look absolutely stunning!! 😍🌸",
    timestamp: now - 1.2 * hour,
  },
  {
    id: "c3",
    postId: "p1",
    userId: "u4",
    text: "Miss this energy!! 🙌",
    timestamp: now - hour,
  },
  {
    id: "c4",
    postId: "p2",
    userId: "u1",
    text: "Was there live! Incredible show 🔥",
    timestamp: now - 2.5 * hour,
  },
  {
    id: "c5",
    postId: "p3",
    userId: "u5",
    text: "These florals are everything 🌸💕",
    timestamp: now - 4 * hour,
  },
  {
    id: "c6",
    postId: "p5",
    userId: "u1",
    text: "This aesthetic is chef's kiss 🍷✨",
    timestamp: now - 8 * hour,
  },
];

export const MOCK_STORIES: Story[] = [
  {
    id: "s1",
    userId: "u1",
    imageUrl:
      "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&q=80",
    timestamp: now - 1 * hour,
    seenBy: ["u6"],
  },
  {
    id: "s2",
    userId: "u1",
    imageUrl:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?w=400&q=80",
    timestamp: now - 2 * hour,
    seenBy: ["u6", "u2"],
  },
  {
    id: "s3",
    userId: "u2",
    imageUrl:
      "https://images.unsplash.com/photo-1501386761578-eaa54b915b8a?w=400&q=80",
    timestamp: now - 3 * hour,
    seenBy: [],
  },
  {
    id: "s4",
    userId: "u3",
    imageUrl:
      "https://images.unsplash.com/photo-1487530811015-780bba9c4f89?w=400&q=80",
    timestamp: now - 4 * hour,
    seenBy: ["u6", "u1", "u4"],
  },
  {
    id: "s5",
    userId: "u3",
    imageUrl:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&q=80",
    timestamp: now - 5 * hour,
    seenBy: ["u6"],
  },
  {
    id: "s6",
    userId: "u4",
    imageUrl:
      "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&q=80",
    timestamp: now - 2 * hour,
    seenBy: [],
  },
  {
    id: "s7",
    userId: "u6",
    imageUrl:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80",
    timestamp: now - 30 * 60 * 1000,
    seenBy: ["u1", "u2"],
  },
];

export const MOCK_CHATS: Chat[] = [
  {
    id: "chat1",
    name: "Aaliyah Chen",
    participants: ["u6", "u1"],
    lastMessage: "Omg the party was SO fun!! 🎉",
    isGroup: false,
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=aaliyah&backgroundColor=ffdfbf",
  },
  {
    id: "chat2",
    name: "Leo King",
    participants: ["u6", "u2"],
    lastMessage: "Sending you the track now 🎵",
    isGroup: false,
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=leo&backgroundColor=b6e3f4",
  },
  {
    id: "chat3",
    name: "Sarah Bloom",
    participants: ["u6", "u3"],
    lastMessage: "Let's meet at the café tomorrow?",
    isGroup: false,
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=sarah&backgroundColor=ffd5dc",
  },
  {
    id: "chat4",
    name: "Elena Rosé",
    participants: ["u6", "u5"],
    lastMessage: "Wine night this Friday 🍷",
    isGroup: false,
    avatarUrl:
      "https://api.dicebear.com/7.x/adventurer/svg?seed=elena&backgroundColor=d1d4f9",
  },
  {
    id: "chat5",
    name: "Choco Squad 🍫",
    participants: ["u6", "u1", "u2", "u3", "u4", "u5"],
    lastMessage: "Aaliyah: Can't wait to see you all! 💕",
    isGroup: true,
  },
  {
    id: "chat6",
    name: "Beach Trip Planning 🏖️",
    participants: ["u6", "u2", "u4"],
    lastMessage: "Jackson: I'll bring the surfboards!",
    isGroup: true,
  },
];

export const MOCK_MESSAGES: Message[] = [
  // chat1 - Aaliyah
  {
    id: "m1",
    chatId: "chat1",
    senderId: "u1",
    text: "Hey!! How are you doing? 💕",
    status: "read",
    timestamp: now - 5 * hour,
  },
  {
    id: "m2",
    chatId: "chat1",
    senderId: "u6",
    text: "Amazing!! Just got home from the party 🎉",
    status: "read",
    timestamp: now - 4.5 * hour,
  },
  {
    id: "m3",
    chatId: "chat1",
    senderId: "u1",
    text: "Me too it was SO good 🔥",
    status: "read",
    timestamp: now - 4 * hour,
  },
  {
    id: "m4",
    chatId: "chat1",
    senderId: "u6",
    text: "Your outfit was everything 😍",
    status: "read",
    timestamp: now - 3.5 * hour,
  },
  {
    id: "m5",
    chatId: "chat1",
    senderId: "u1",
    text: "Aww stop it you!! 🥹💕",
    status: "read",
    timestamp: now - 3 * hour,
  },
  {
    id: "m6",
    chatId: "chat1",
    senderId: "u1",
    text: "Omg the party was SO fun!! 🎉",
    status: "read",
    timestamp: now - 1 * hour,
  },

  // chat2 - Leo
  {
    id: "m7",
    chatId: "chat2",
    senderId: "u6",
    text: "Bro the new beat is fire 🔥",
    status: "read",
    timestamp: now - 8 * hour,
  },
  {
    id: "m8",
    chatId: "chat2",
    senderId: "u2",
    text: "Right?? Worked on it all night",
    status: "read",
    timestamp: now - 7.5 * hour,
  },
  {
    id: "m9",
    chatId: "chat2",
    senderId: "u6",
    text: "When's it dropping?",
    status: "read",
    timestamp: now - 7 * hour,
  },
  {
    id: "m10",
    chatId: "chat2",
    senderId: "u2",
    text: "Friday! Can you share it?",
    status: "read",
    timestamp: now - 6 * hour,
  },
  {
    id: "m11",
    chatId: "chat2",
    senderId: "u6",
    text: "100% 🙌",
    status: "read",
    timestamp: now - 5 * hour,
  },
  {
    id: "m12",
    chatId: "chat2",
    senderId: "u2",
    text: "Sending you the track now 🎵",
    status: "delivered",
    timestamp: now - 30 * 60000,
  },

  // chat3 - Sarah
  {
    id: "m13",
    chatId: "chat3",
    senderId: "u3",
    text: "Hey! Did you see my new post? 🌸",
    status: "read",
    timestamp: now - 10 * hour,
  },
  {
    id: "m14",
    chatId: "chat3",
    senderId: "u6",
    text: "Yes!! The florals are gorgeous 😍",
    status: "read",
    timestamp: now - 9.5 * hour,
  },
  {
    id: "m15",
    chatId: "chat3",
    senderId: "u3",
    text: "Thank you!! I got them from this tiny shop",
    status: "read",
    timestamp: now - 9 * hour,
  },
  {
    id: "m16",
    chatId: "chat3",
    senderId: "u6",
    text: "We need to go together!",
    status: "read",
    timestamp: now - 8 * hour,
  },
  {
    id: "m17",
    chatId: "chat3",
    senderId: "u3",
    text: "Definitely!! 🌺",
    status: "read",
    timestamp: now - 7 * hour,
  },
  {
    id: "m18",
    chatId: "chat3",
    senderId: "u3",
    text: "Let's meet at the café tomorrow?",
    status: "sent",
    timestamp: now - 2 * hour,
  },

  // chat4 - Elena
  {
    id: "m19",
    chatId: "chat4",
    senderId: "u5",
    text: "Hiii! How's everything? 🌹",
    status: "read",
    timestamp: now - 15 * hour,
  },
  {
    id: "m20",
    chatId: "chat4",
    senderId: "u6",
    text: "So good!! Busy but happy ✨",
    status: "read",
    timestamp: now - 14 * hour,
  },
  {
    id: "m21",
    chatId: "chat4",
    senderId: "u5",
    text: "We need to hang soon!",
    status: "read",
    timestamp: now - 12 * hour,
  },
  {
    id: "m22",
    chatId: "chat4",
    senderId: "u6",
    text: "Yes! When are you free?",
    status: "read",
    timestamp: now - 11 * hour,
  },
  {
    id: "m23",
    chatId: "chat4",
    senderId: "u5",
    text: "This weekend?",
    status: "read",
    timestamp: now - 6 * hour,
  },
  {
    id: "m24",
    chatId: "chat4",
    senderId: "u5",
    text: "Wine night this Friday 🍷",
    status: "delivered",
    timestamp: now - 1 * hour,
  },

  // chat5 - Choco Squad
  {
    id: "m25",
    chatId: "chat5",
    senderId: "u2",
    text: "Everyone coming to the concert? 🎵",
    status: "read",
    timestamp: now - 20 * hour,
  },
  {
    id: "m26",
    chatId: "chat5",
    senderId: "u3",
    text: "YES!! So excited 🙌",
    status: "read",
    timestamp: now - 19 * hour,
  },
  {
    id: "m27",
    chatId: "chat5",
    senderId: "u4",
    text: "Let's pregame first!",
    status: "read",
    timestamp: now - 18 * hour,
  },
  {
    id: "m28",
    chatId: "chat5",
    senderId: "u5",
    text: "I'll bring rosé 🍷",
    status: "read",
    timestamp: now - 17 * hour,
  },
  {
    id: "m29",
    chatId: "chat5",
    senderId: "u6",
    text: "This is going to be the best night ever 🔥",
    status: "read",
    timestamp: now - 16 * hour,
  },
  {
    id: "m30",
    chatId: "chat5",
    senderId: "u1",
    text: "Aaliyah: Can't wait to see you all! 💕",
    status: "read",
    timestamp: now - 2 * hour,
  },
  {
    id: "m31",
    chatId: "chat5",
    senderId: "u2",
    text: "Same!! It's been too long 😭",
    status: "read",
    timestamp: now - 1.5 * hour,
  },
  {
    id: "m32",
    chatId: "chat5",
    senderId: "u3",
    text: "Counting down the hours!!",
    status: "read",
    timestamp: now - 1 * hour,
  },

  // chat6 - Beach Trip
  {
    id: "m33",
    chatId: "chat6",
    senderId: "u6",
    text: "So when are we going? 🏖️",
    status: "read",
    timestamp: now - 24 * hour,
  },
  {
    id: "m34",
    chatId: "chat6",
    senderId: "u2",
    text: "Next weekend works for me!",
    status: "read",
    timestamp: now - 23 * hour,
  },
  {
    id: "m35",
    chatId: "chat6",
    senderId: "u4",
    text: "Perfect! The waves are going to be epic 🌊",
    status: "read",
    timestamp: now - 22 * hour,
  },
  {
    id: "m36",
    chatId: "chat6",
    senderId: "u6",
    text: "I'll book the place 🏠",
    status: "read",
    timestamp: now - 20 * hour,
  },
  {
    id: "m37",
    chatId: "chat6",
    senderId: "u2",
    text: "You're the best!!",
    status: "read",
    timestamp: now - 18 * hour,
  },
  {
    id: "m38",
    chatId: "chat6",
    senderId: "u4",
    text: "Jackson: I'll bring the surfboards!",
    status: "read",
    timestamp: now - 4 * hour,
  },
];

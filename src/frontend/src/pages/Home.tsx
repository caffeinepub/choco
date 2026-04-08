import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
} from "@/components/ui/drawer";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { getPostComments, getUserById, useStore } from "@/store";
import type { Comment, Post, Story, User } from "@/types";
import { Heart, MessageCircle, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ── Helpers ───────────────────────────────────────────────────────────────────
function relativeTime(ts: number): string {
  const diff = (Date.now() - ts) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return `${Math.floor(diff / 86400)}d ago`;
}

// ── Story Viewer ──────────────────────────────────────────────────────────────
interface StoryViewerProps {
  stories: Story[];
  initialIndex: number;
  users: User[];
  onClose: () => void;
  onSeen: (storyId: string) => void;
}

function StoryViewer({
  stories,
  initialIndex,
  users,
  onClose,
  onSeen,
}: StoryViewerProps) {
  const [idx, setIdx] = useState(initialIndex);
  const [progress, setProgress] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const story = stories[idx];
  const user = story ? getUserById(users, story.userId) : null;

  const advance = useCallback(() => {
    setIdx((i) => {
      if (i + 1 >= stories.length) {
        onClose();
        return i;
      }
      return i + 1;
    });
    setProgress(0);
  }, [stories.length, onClose]);

  useEffect(() => {
    if (!story) return;
    onSeen(story.id);
    setProgress(0);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          if (timerRef.current) clearInterval(timerRef.current);
          advance();
          return 100;
        }
        return p + 2;
      });
    }, 100);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [story, onSeen, advance]);

  if (!story || !user) return null;

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 bg-black flex items-center justify-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        data-ocid="story-viewer"
      >
        <div className="relative w-full max-w-sm h-full">
          {/* Progress bars */}
          <div className="absolute top-3 left-3 right-3 z-10 flex gap-1">
            {stories.map((s, i) => (
              <div
                key={s.id}
                className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden"
              >
                <div
                  className="h-full bg-white"
                  style={{
                    width: i < idx ? "100%" : i === idx ? `${progress}%` : "0%",
                  }}
                />
              </div>
            ))}
          </div>

          {/* User info */}
          <div className="absolute top-8 left-3 right-10 z-10 flex items-center gap-2">
            <Avatar className="w-8 h-8 border border-white/50">
              <AvatarImage src={user.avatarUrl} alt={user.displayName} />
              <AvatarFallback>{user.displayName[0]}</AvatarFallback>
            </Avatar>
            <span className="text-white font-semibold text-sm font-display drop-shadow">
              {user.displayName}
            </span>
            <span className="text-white/70 text-xs">
              {relativeTime(story.timestamp)}
            </span>
          </div>

          {/* Close */}
          <button
            type="button"
            onClick={onClose}
            className="absolute top-7 right-3 z-10 p-1 text-white/80 hover:text-white"
            aria-label="Close story"
          >
            <X size={22} />
          </button>

          {/* View count */}
          <div className="absolute bottom-10 left-3 z-10 text-white/70 text-xs">
            👁 {story.seenBy.length} views
          </div>

          {/* Tap prev */}
          <button
            type="button"
            onClick={() => {
              setIdx((i) => Math.max(0, i - 1));
              setProgress(0);
            }}
            className="absolute left-0 top-0 bottom-0 w-1/3 z-10"
            aria-label="Previous story"
          />
          {/* Tap next */}
          <button
            type="button"
            onClick={advance}
            className="absolute right-0 top-0 bottom-0 w-2/3 z-10"
            aria-label="Next story"
          />

          <img
            src={story.imageUrl}
            alt="Story"
            className="w-full h-full object-cover"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ── Stories Strip ─────────────────────────────────────────────────────────────
interface StoriesStripProps {
  stories: Story[];
  users: User[];
  currentUser: User | null;
  onOpenStory: (stories: Story[], index: number) => void;
}

function StoriesStrip({
  stories,
  users,
  currentUser,
  onOpenStory,
}: StoriesStripProps) {
  const userStoryMap = new Map<string, Story>();
  for (const s of stories) {
    if (!userStoryMap.has(s.userId)) userStoryMap.set(s.userId, s);
  }

  const orderedUsers: User[] = [];
  if (currentUser && userStoryMap.has(currentUser.id)) {
    const cu = users.find((u) => u.id === currentUser.id);
    if (cu) orderedUsers.push(cu);
  }
  for (const [uid] of userStoryMap) {
    if (uid !== currentUser?.id) {
      const u = users.find((uu) => uu.id === uid);
      if (u) orderedUsers.push(u);
    }
  }

  const handleTap = (user: User) => {
    const userStories = stories.filter((s) => s.userId === user.id);
    onOpenStory(userStories, 0);
  };

  return (
    <div
      className="flex gap-3 px-4 py-3 overflow-x-auto"
      style={{ scrollbarWidth: "none" }}
      data-ocid="stories-strip"
    >
      {orderedUsers.map((user) => {
        const story = userStoryMap.get(user.id)!;
        const isSeen = currentUser
          ? story.seenBy.includes(currentUser.id)
          : false;
        const isMe = user.id === currentUser?.id;

        return (
          <button
            key={user.id}
            type="button"
            className="flex flex-col items-center gap-1.5 shrink-0 group"
            onClick={() => handleTap(user)}
            data-ocid={`story-${user.id}`}
          >
            <div
              className={
                isSeen
                  ? "p-[2px] rounded-full bg-muted"
                  : "p-[2px] rounded-full"
              }
              style={
                isSeen
                  ? undefined
                  : {
                      background:
                        "linear-gradient(135deg, oklch(0.6 0.25 322), oklch(0.66 0.24 331), oklch(0.72 0.22 340))",
                    }
              }
            >
              <div className="bg-background rounded-full p-[2px]">
                <Avatar className="w-14 h-14 group-hover:scale-105 transition-smooth">
                  <AvatarImage src={user.avatarUrl} alt={user.displayName} />
                  <AvatarFallback className="bg-primary/20 text-primary font-bold text-sm">
                    {user.displayName[0]}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            <span className="text-xs font-medium text-foreground truncate max-w-[64px] text-center">
              {isMe ? "You" : user.displayName.split(" ")[0]}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ── Comments Drawer ───────────────────────────────────────────────────────────
interface CommentsDrawerProps {
  post: Post;
  users: User[];
  comments: Comment[];
  currentUser: User | null;
  onClose: () => void;
  onAddComment: (text: string) => void;
}

function CommentsDrawer({
  post,
  users,
  comments,
  currentUser,
  onClose,
  onAddComment,
}: CommentsDrawerProps) {
  const [text, setText] = useState("");
  const postComments = getPostComments(comments, post.id);

  const handleSubmit = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    onAddComment(trimmed);
    setText("");
  };

  return (
    <Drawer
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent
        className="bg-card border-border max-h-[85vh] flex flex-col"
        data-ocid="comments-drawer"
      >
        <DrawerHeader className="border-b border-border pb-3 shrink-0">
          <DrawerTitle className="font-display text-center text-foreground">
            Comments
          </DrawerTitle>
        </DrawerHeader>

        <div
          className="flex-1 overflow-y-auto px-4 py-3 space-y-4 min-h-0"
          style={{ maxHeight: "55vh" }}
        >
          {postComments.length === 0 ? (
            <p className="text-center text-muted-foreground text-sm py-8">
              No comments yet — be the first! 💬
            </p>
          ) : (
            postComments.map((c) => {
              const author = getUserById(users, c.userId);
              if (!author) return null;
              return (
                <div key={c.id} className="flex gap-3 items-start">
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarImage
                      src={author.avatarUrl}
                      alt={author.displayName}
                    />
                    <AvatarFallback className="bg-primary/20 text-primary text-xs">
                      {author.displayName[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-1.5 flex-wrap">
                      <span className="font-semibold text-sm text-foreground font-display">
                        {author.displayName}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {relativeTime(c.timestamp)}
                      </span>
                    </div>
                    <p className="text-sm text-foreground/90 mt-0.5 break-words">
                      {c.text}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="border-t border-border px-4 py-3 flex gap-2 items-center bg-card shrink-0">
          {currentUser && (
            <Avatar className="w-8 h-8 shrink-0">
              <AvatarImage
                src={currentUser.avatarUrl}
                alt={currentUser.displayName}
              />
              <AvatarFallback>{currentUser.displayName[0]}</AvatarFallback>
            </Avatar>
          )}
          <Input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Add a comment..."
            className="flex-1 bg-secondary border-border text-foreground placeholder:text-muted-foreground h-9 text-sm"
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSubmit();
            }}
            data-ocid="comment-input"
          />
          <Button
            type="button"
            size="icon"
            className="h-9 w-9 gradient-primary border-0 shrink-0"
            onClick={handleSubmit}
            disabled={!text.trim()}
            data-ocid="comment-submit"
          >
            <Send size={16} className="text-white" />
          </Button>
        </div>
      </DrawerContent>
    </Drawer>
  );
}

// ── Post Card ─────────────────────────────────────────────────────────────────
interface PostCardProps {
  post: Post;
  author: User;
  isLiked: boolean;
  onLike: () => void;
  onComment: () => void;
  index: number;
}

function PostCard({
  post,
  author,
  isLiked,
  onLike,
  onComment,
  index,
}: PostCardProps) {
  const [heartAnim, setHeartAnim] = useState(false);

  const handleLike = () => {
    onLike();
    if (!isLiked) {
      setHeartAnim(true);
      setTimeout(() => setHeartAnim(false), 500);
    }
  };

  return (
    <motion.article
      className="bg-card rounded-2xl overflow-hidden shadow-subtle border border-border/50"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: index * 0.06,
        ease: [0.4, 0, 0.2, 1],
      }}
      data-ocid={`post-card-${post.id}`}
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-4 pt-3 pb-2">
        <div className="relative shrink-0">
          <Avatar className="w-10 h-10 border-2 border-primary/30">
            <AvatarImage src={author.avatarUrl} alt={author.displayName} />
            <AvatarFallback className="bg-primary/20 text-primary font-bold">
              {author.displayName[0]}
            </AvatarFallback>
          </Avatar>
          {author.isOnline && (
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-card" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-display font-bold text-sm text-foreground truncate">
            {author.displayName}
          </p>
          <p className="text-xs text-muted-foreground truncate">
            @{author.username}
          </p>
        </div>
        <span className="text-xs text-muted-foreground shrink-0">
          {relativeTime(post.timestamp)}
        </span>
      </div>

      {/* Image */}
      <div className="aspect-[4/3] bg-muted overflow-hidden">
        <img
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      {/* Actions */}
      <div className="px-4 pt-2 pb-1 flex items-center gap-1">
        <button
          type="button"
          onClick={handleLike}
          className="flex items-center gap-1.5 py-1.5 pr-3 rounded-lg transition-smooth hover:bg-pink-500/10 group"
          data-ocid={`like-btn-${post.id}`}
          aria-label={isLiked ? "Unlike" : "Like"}
        >
          <motion.span
            animate={
              heartAnim ? { scale: [1, 1.5, 0.85, 1.2, 1] } : { scale: 1 }
            }
            transition={{ duration: 0.45 }}
            className="flex items-center"
          >
            <Heart
              size={22}
              className={`transition-smooth ${
                isLiked
                  ? "fill-pink-500 text-pink-500"
                  : "text-muted-foreground group-hover:text-pink-400"
              }`}
              strokeWidth={isLiked ? 0 : 2}
            />
          </motion.span>
          <span
            className={`text-sm font-semibold tabular-nums transition-smooth ${
              isLiked ? "text-pink-500" : "text-muted-foreground"
            }`}
          >
            {post.likesCount}
          </span>
        </button>

        <button
          type="button"
          onClick={onComment}
          className="flex items-center gap-1.5 py-1.5 pr-3 rounded-lg transition-smooth hover:bg-primary/10 group"
          data-ocid={`comment-btn-${post.id}`}
          aria-label="Comments"
        >
          <MessageCircle
            size={22}
            className="text-muted-foreground group-hover:text-primary transition-smooth"
          />
          <span className="text-sm font-semibold tabular-nums text-muted-foreground">
            {post.commentsCount}
          </span>
        </button>

        <button
          type="button"
          className="flex items-center gap-1.5 py-1.5 px-2 rounded-lg transition-smooth hover:bg-primary/10 group"
          aria-label="Share"
        >
          <Send
            size={20}
            className="text-muted-foreground group-hover:text-primary transition-smooth"
          />
        </button>
      </div>

      {/* Author + caption */}
      <div className="px-4 pb-3">
        <div className="flex items-start gap-2">
          <Avatar className="w-7 h-7 shrink-0 mt-0.5 border border-primary/20">
            <AvatarImage src={author.avatarUrl} alt={author.displayName} />
            <AvatarFallback className="text-[10px] bg-primary/10 text-primary">
              {author.displayName[0]}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm leading-snug text-foreground/90 break-words">
              <span className="font-bold font-display mr-1 text-foreground">
                {author.displayName}
              </span>
              {post.caption}
            </p>
            {post.commentsCount > 0 && (
              <button
                type="button"
                onClick={onComment}
                className="mt-1 text-xs text-muted-foreground hover:text-primary transition-smooth"
                data-ocid={`see-all-comments-${post.id}`}
              >
                See all {post.commentsCount} comments
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}

// ── Home Page ─────────────────────────────────────────────────────────────────
export default function Home() {
  const posts = useStore((s) => s.posts);
  const users = useStore((s) => s.users);
  const stories = useStore((s) => s.stories);
  const comments = useStore((s) => s.comments);
  const likedPosts = useStore((s) => s.likedPosts);
  const currentUser = useStore((s) => s.currentUser);
  const likePost = useStore((s) => s.likePost);
  const addComment = useStore((s) => s.addComment);
  const markStorySeen = useStore((s) => s.markStorySeen);

  const [openCommentPost, setOpenCommentPost] = useState<Post | null>(null);
  const [storyViewer, setStoryViewer] = useState<{
    stories: Story[];
    index: number;
  } | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 150);
    return () => clearTimeout(t);
  }, []);

  const handleAddComment = (text: string) => {
    if (!openCommentPost || !currentUser) return;
    const comment: Comment = {
      id: `c_${Date.now()}`,
      postId: openCommentPost.id,
      userId: currentUser.id,
      text,
      timestamp: Date.now(),
    };
    addComment(comment);
  };

  if (!loaded) {
    return (
      <div className="flex flex-col gap-4 p-4">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-card rounded-2xl overflow-hidden border border-border/50 p-4 space-y-3"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10 rounded-full" />
              <div className="flex-1 space-y-1.5">
                <Skeleton className="h-3.5 w-32" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <Skeleton className="h-48 w-full rounded-xl" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-col pb-4" data-ocid="home-feed">
      {/* Stories strip */}
      <div className="bg-card/60 border-b border-border/40 sticky top-0 z-10">
        <StoriesStrip
          stories={stories}
          users={users}
          currentUser={currentUser}
          onOpenStory={(ss, idx) => setStoryViewer({ stories: ss, index: idx })}
        />
      </div>

      {/* Feed posts */}
      <div className="flex flex-col gap-3 px-3 pt-3">
        {posts.map((post, index) => {
          const author = getUserById(users, post.userId);
          if (!author) return null;
          return (
            <PostCard
              key={post.id}
              post={post}
              author={author}
              isLiked={likedPosts.has(post.id)}
              onLike={() => likePost(post.id)}
              onComment={() => setOpenCommentPost(post)}
              index={index}
            />
          );
        })}
      </div>

      {/* Comments drawer */}
      {openCommentPost && (
        <CommentsDrawer
          post={openCommentPost}
          users={users}
          comments={comments}
          currentUser={currentUser}
          onClose={() => setOpenCommentPost(null)}
          onAddComment={handleAddComment}
        />
      )}

      {/* Story viewer */}
      {storyViewer && (
        <StoryViewer
          stories={storyViewer.stories}
          initialIndex={storyViewer.index}
          users={users}
          onClose={() => setStoryViewer(null)}
          onSeen={markStorySeen}
        />
      )}
    </div>
  );
}

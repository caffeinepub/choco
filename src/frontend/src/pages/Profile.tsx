import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { getUserById, useStore } from "@/store";
import type { Post } from "@/types";
import { useNavigate, useParams } from "@tanstack/react-router";
import { ArrowLeft, Grid, Settings, UserMinus, UserPlus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";

function formatCount(n: number): string {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}

interface EditModalProps {
  open: boolean;
  onClose: () => void;
  initialDisplayName: string;
  initialBio: string;
  initialAvatarUrl: string;
  onSave: (fields: {
    displayName: string;
    bio: string;
    avatarUrl: string;
  }) => void;
}

function EditProfileModal({
  open,
  onClose,
  initialDisplayName,
  initialBio,
  initialAvatarUrl,
  onSave,
}: EditModalProps) {
  const [displayName, setDisplayName] = useState(initialDisplayName);
  const [bio, setBio] = useState(initialBio);
  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl);

  function handleSave() {
    onSave({ displayName, bio, avatarUrl });
    onClose();
  }

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="bg-card border-border max-w-sm mx-auto"
        data-ocid="edit-profile-modal"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg font-bold text-foreground">
            Edit Profile
          </DialogTitle>
        </DialogHeader>

        <div className="flex flex-col items-center gap-4 pt-2">
          {/* Avatar preview */}
          <div className="p-0.5 rounded-full gradient-primary">
            <Avatar className="w-20 h-20 ring-2 ring-background">
              <AvatarImage src={avatarUrl} alt={displayName} />
              <AvatarFallback className="text-2xl font-bold gradient-primary text-white">
                {displayName[0] ?? "?"}
              </AvatarFallback>
            </Avatar>
          </div>

          <div className="w-full space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Display Name
              </Label>
              <Input
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="bg-secondary border-border text-foreground"
                placeholder="Your display name"
                data-ocid="edit-displayname-input"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Bio
              </Label>
              <Textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="bg-secondary border-border text-foreground resize-none"
                placeholder="Tell the world about yourself..."
                rows={3}
                data-ocid="edit-bio-input"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Avatar URL
              </Label>
              <Input
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                className="bg-secondary border-border text-foreground"
                placeholder="https://..."
                data-ocid="edit-avatar-input"
              />
            </div>

            <div className="flex gap-2 pt-2">
              <Button
                type="button"
                variant="outline"
                className="flex-1 border-border text-foreground"
                onClick={onClose}
              >
                Cancel
              </Button>
              <Button
                type="button"
                className="flex-1 gradient-primary text-white font-semibold hover:opacity-90 transition-smooth"
                onClick={handleSave}
                data-ocid="edit-profile-save-btn"
              >
                Save Changes
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function ProfileGrid({ posts }: { posts: Post[] }) {
  const navigate = useNavigate();
  const [expandedPost, setExpandedPost] = useState<Post | null>(null);

  if (posts.length === 0) {
    return (
      <div className="py-16 text-center" data-ocid="profile-empty-posts">
        <Grid size={40} className="mx-auto text-muted-foreground/30 mb-3" />
        <p className="text-muted-foreground text-sm font-medium">
          No posts yet
        </p>
        <p className="text-xs text-muted-foreground/60 mt-1">
          Share your first moment!
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-3 gap-0.5" data-ocid="profile-grid">
        {posts.map((post, i) => (
          <motion.button
            type="button"
            key={post.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05, duration: 0.2 }}
            className="aspect-square overflow-hidden bg-muted relative group"
            onClick={() => setExpandedPost(post)}
            data-ocid={`profile-post-${post.id}`}
          >
            <img
              src={post.imageUrl}
              alt={post.caption}
              className="w-full h-full object-cover transition-smooth group-hover:scale-105 group-hover:brightness-90"
              loading="lazy"
            />
          </motion.button>
        ))}
      </div>

      {/* Expanded post overlay */}
      <AnimatePresence>
        {expandedPost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/95 flex flex-col"
            data-ocid="post-expand-overlay"
          >
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-card">
              <button
                type="button"
                onClick={() => setExpandedPost(null)}
                className="text-muted-foreground hover:text-foreground transition-smooth"
                aria-label="Close"
              >
                <ArrowLeft size={20} />
              </button>
              <span className="font-display font-bold text-foreground">
                Post
              </span>
            </div>
            <div className="flex-1 overflow-y-auto">
              <img
                src={expandedPost.imageUrl}
                alt={expandedPost.caption}
                className="w-full object-cover max-h-[60vh]"
              />
              <div className="px-4 py-4 space-y-2">
                <p className="text-sm text-foreground leading-relaxed">
                  {expandedPost.caption}
                </p>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span>❤️ {formatCount(expandedPost.likesCount)} likes</span>
                  <span>💬 {expandedPost.commentsCount} comments</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  className="text-sm border-border"
                  onClick={() => {
                    setExpandedPost(null);
                    navigate({ to: "/" });
                  }}
                >
                  View full post
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Profile() {
  const params = useParams({ strict: false });
  const navigate = useNavigate();
  const users = useStore((s) => s.users);
  const posts = useStore((s) => s.posts);
  const currentUser = useStore((s) => s.currentUser);
  const followedUsers = useStore((s) => s.followedUsers);
  const toggleFollow = useStore((s) => s.toggleFollow);
  const updateProfile = useStore((s) => s.updateProfile);
  const logout = useStore((s) => s.logout);
  const [editOpen, setEditOpen] = useState(false);

  const userId = (params as { userId?: string }).userId;
  const targetUser = userId ? getUserById(users, userId) : currentUser;
  const isOwnProfile = !userId || userId === currentUser?.id;

  if (!targetUser) {
    return (
      <div className="flex items-center justify-center h-full p-8 text-muted-foreground">
        User not found
      </div>
    );
  }

  const userPosts = posts.filter((p) => p.userId === targetUser.id);
  const isFollowing = followedUsers.has(targetUser.id);

  function handleLogout() {
    logout();
    navigate({ to: "/login" });
  }

  function handleSaveProfile(fields: {
    displayName: string;
    bio: string;
    avatarUrl: string;
  }) {
    updateProfile(fields);
  }

  return (
    <div className="pb-6" data-ocid="profile-page">
      {/* Back button for other users */}
      {!isOwnProfile && (
        <div className="px-4 py-3 flex items-center gap-2 bg-card border-b border-border">
          <button
            type="button"
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-smooth"
            aria-label="Go back"
            data-ocid="profile-back-btn"
          >
            <ArrowLeft size={20} />
            <span className="text-sm font-medium">Back</span>
          </button>
        </div>
      )}

      {/* Pink gradient banner */}
      <div className="relative h-28 gradient-primary overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute -top-6 -left-6 w-28 h-28 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-4 right-8 w-20 h-20 rounded-full bg-white/10 blur-xl" />

        {/* Own profile: settings icon */}
        {isOwnProfile && (
          <button
            type="button"
            className="absolute top-3 right-4 w-9 h-9 flex items-center justify-center rounded-full bg-white/20 text-white hover:bg-white/30 transition-smooth"
            aria-label="Settings"
            data-ocid="profile-settings-btn"
            onClick={() => toast.info("Settings coming soon")}
          >
            <Settings size={18} />
          </button>
        )}
      </div>

      {/* Avatar row (overlaps banner) */}
      <div className="relative px-4 -mt-12 mb-3">
        <div className="flex items-end justify-between">
          {/* Avatar with ring */}
          <div className="relative">
            <div className="p-1 rounded-full bg-background">
              <div className="p-0.5 rounded-full gradient-primary">
                <Avatar className="w-20 h-20 ring-2 ring-background">
                  <AvatarImage
                    src={targetUser.avatarUrl}
                    alt={targetUser.displayName}
                  />
                  <AvatarFallback className="text-2xl font-bold gradient-primary text-white">
                    {targetUser.displayName[0]}
                  </AvatarFallback>
                </Avatar>
              </div>
            </div>
            {targetUser.isOnline && (
              <span className="absolute bottom-1.5 right-1.5 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-background" />
            )}
          </div>

          {/* Action buttons (right of avatar) */}
          <div className="flex gap-2 pb-1">
            {isOwnProfile ? (
              <>
                <Button
                  type="button"
                  variant="outline"
                  className="border-border text-foreground h-9 px-4 text-sm font-semibold"
                  onClick={() => setEditOpen(true)}
                  data-ocid="edit-profile-btn"
                >
                  Edit Profile
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  className={`h-9 px-4 text-sm font-semibold transition-smooth ${
                    isFollowing
                      ? "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                      : "gradient-primary text-white hover:opacity-90"
                  }`}
                  onClick={() => toggleFollow(targetUser.id)}
                  data-ocid="follow-btn"
                >
                  {isFollowing ? (
                    <span className="flex items-center gap-1.5">
                      <UserMinus size={15} />
                      Following
                    </span>
                  ) : (
                    <span className="flex items-center gap-1.5">
                      <UserPlus size={15} />
                      Follow
                    </span>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  className="border-border text-foreground h-9 px-3 text-sm font-semibold"
                  onClick={() => {
                    const dm = useStore
                      .getState()
                      .chats.find(
                        (c) =>
                          !c.isGroup &&
                          c.participants.includes(targetUser.id) &&
                          c.participants.includes(currentUser?.id ?? ""),
                      );
                    if (dm)
                      navigate({
                        to: "/chat/$chatId",
                        params: { chatId: dm.id },
                      });
                  }}
                  data-ocid="message-user-btn"
                >
                  Message
                </Button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Name & Bio */}
      <div className="px-4 pb-4">
        <h2 className="font-display font-bold text-base text-foreground leading-tight">
          {targetUser.displayName}
        </h2>
        <p className="text-xs text-muted-foreground mt-0.5">
          @{targetUser.username}
        </p>
        {targetUser.bio && (
          <p className="text-sm text-foreground mt-2 leading-relaxed break-words">
            {targetUser.bio}
          </p>
        )}

        {/* Logout for own profile */}
        {isOwnProfile && (
          <button
            type="button"
            className="mt-3 text-xs text-muted-foreground hover:text-destructive transition-smooth"
            onClick={handleLogout}
            data-ocid="logout-btn"
          >
            Sign out
          </button>
        )}
      </div>

      {/* Stats row */}
      <div className="mx-4 mb-4 rounded-xl bg-card border border-border p-3 grid grid-cols-3 divide-x divide-border">
        {[
          { label: "Posts", value: userPosts.length },
          { label: "Followers", value: targetUser.followersCount },
          { label: "Following", value: targetUser.followingCount },
        ].map(({ label, value }) => (
          <div key={label} className="text-center px-2">
            <p className="font-display text-lg font-black text-foreground leading-tight">
              {formatCount(value)}
            </p>
            <p className="text-[11px] text-muted-foreground mt-0.5">{label}</p>
          </div>
        ))}
      </div>

      {/* Grid tab */}
      <div className="flex border-b border-border">
        <div className="flex-1 flex items-center justify-center py-3 border-b-2 border-primary">
          <Grid size={18} className="text-primary" />
        </div>
      </div>

      {/* Posts grid */}
      <ProfileGrid posts={userPosts} />

      {/* Edit profile modal */}
      {isOwnProfile && (
        <EditProfileModal
          open={editOpen}
          onClose={() => setEditOpen(false)}
          initialDisplayName={targetUser.displayName}
          initialBio={targetUser.bio}
          initialAvatarUrl={targetUser.avatarUrl}
          onSave={handleSaveProfile}
        />
      )}
    </div>
  );
}

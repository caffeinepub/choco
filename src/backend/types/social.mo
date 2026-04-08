import Common "common";

module {
  public type User = {
    id : Common.UserId;
    username : Text;
    displayName : Text;
    bio : Text;
    avatarUrl : Text;
    followersCount : Nat;
    followingCount : Nat;
    isOnline : Bool;
  };

  public type Post = {
    id : Common.PostId;
    userId : Common.UserId;
    imageUrl : Text;
    caption : Text;
    likesCount : Nat;
    commentsCount : Nat;
    timestamp : Common.Timestamp;
  };

  public type Story = {
    id : Common.StoryId;
    userId : Common.UserId;
    imageUrl : Text;
    timestamp : Common.Timestamp;
    seenBy : [Common.UserId];
  };

  public type Message = {
    id : Common.MessageId;
    chatId : Common.ChatId;
    senderId : Common.UserId;
    text : Text;
    status : Common.MessageStatus;
    timestamp : Common.Timestamp;
  };

  public type Chat = {
    id : Common.ChatId;
    name : Text;
    participants : [Common.UserId];
    lastMessage : ?Text;
    isGroup : Bool;
  };
};

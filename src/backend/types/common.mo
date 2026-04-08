module {
  public type UserId = Text;
  public type ChatId = Text;
  public type PostId = Text;
  public type StoryId = Text;
  public type MessageId = Text;
  public type Timestamp = Int;

  public type MessageStatus = {
    #sent;
    #delivered;
    #read_;
  };
};

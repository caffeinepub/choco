import Runtime "mo:core/Runtime";
import Types "../types/social";
import Common "../types/common";

module {
  public func getUsers() : [Types.User] {
    Runtime.trap("not implemented");
  };

  public func getPosts() : [Types.Post] {
    Runtime.trap("not implemented");
  };

  public func getStories() : [Types.Story] {
    Runtime.trap("not implemented");
  };

  public func getChats() : [Types.Chat] {
    Runtime.trap("not implemented");
  };

  public func getMessages(chatId : Common.ChatId) : [Types.Message] {
    Runtime.trap("not implemented");
  };
};

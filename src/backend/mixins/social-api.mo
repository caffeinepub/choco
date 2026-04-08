import Runtime "mo:core/Runtime";
import Types "../types/social";
import Common "../types/common";

mixin () {
  public query func getUsers() : async [Types.User] {
    Runtime.trap("not implemented");
  };

  public query func getPosts() : async [Types.Post] {
    Runtime.trap("not implemented");
  };

  public query func getStories() : async [Types.Story] {
    Runtime.trap("not implemented");
  };

  public query func getChats() : async [Types.Chat] {
    Runtime.trap("not implemented");
  };

  public query func getMessages(chatId : Common.ChatId) : async [Types.Message] {
    Runtime.trap("not implemented");
  };

  public query func ping() : async Text {
    Runtime.trap("not implemented");
  };
};

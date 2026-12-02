import FriendItem from "./FriendItem";

function FriendList({ friends, onToggleFollow }) {
  return (
    <div className="friends">
      <h3>My Friends</h3>
      <p>Total Friends : {friends.length}</p>
      <div className="list">
        {friends.map((friend) => (
          <FriendItem
            key={friend.id}
            friend={friend}
            onToggleFollow={onToggleFollow}
          />
        ))}
      </div>
    </div>
  );
}

export default FriendList;

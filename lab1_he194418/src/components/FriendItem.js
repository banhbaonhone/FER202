function FriendItem({ friend, onToggleFollow }) {
  return (
    <div className="friend-row">
      <span>
        {friend.name} - {friend.age} - {friend.address}
      </span>
      <button className="btn" onClick={() => onToggleFollow(friend.id)}>
        {friend.isFollowing ? "Unfollow" : "Follow"}
      </button>
    </div>
  );
}

export default FriendItem;

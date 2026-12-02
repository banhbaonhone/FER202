import {useState} from "react";
import "./App.css";
import studentProfile from "./data/student";
import friendsData from "./data/friends";
import StudentProfile from "./components/StudentProfile";
import FriendList from "./components/FriendList";

function App() {
  const [isOnline, setIsOnline] = useState(studentProfile.isOnline);
  const [friends, setFriends] = useState(friendsData);

  const toggleStatus = () => {
    setIsOnline(!isOnline);
  };

  const toggleFollow = (id) => {
    const updatedFriends = friends.map((friend) => {
      if (friend.id === id) {
        return {...friend, isFollowing: !friend.isFollowing};
      }
      return friend;
    });
    setFriends(updatedFriends);
  };

  return (
    <div className="card">
      <StudentProfile
        student={studentProfile}
        isOnline={isOnline}
        onToggleStatus={toggleStatus}
      />
      <FriendList friends={friends} onToggleFollow={toggleFollow} />
    </div>
  );
}

export default App;

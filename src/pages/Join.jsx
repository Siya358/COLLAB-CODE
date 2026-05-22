import React, { useState } from "react";

const Join = () => {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");

  const handleJoin = () => {
    if (!name || !room) return;

    localStorage.setItem("username", name);
    window.location.href = `/${room}`;
  };

  return (
    <div>
      <h2>Join Room</h2>

      <input
        placeholder="Enter your name"
        onChange={(e) => setName(e.target.value)}
      />

      <input
        placeholder="Enter room ID"
        onChange={(e) => setRoom(e.target.value)}
      />

      <button onClick={handleJoin}>Join</button>
    </div>
  );
};

export default Join;
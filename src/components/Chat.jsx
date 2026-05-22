import React, { useState, useEffect } from "react";
import socket from "../socket";

const Chat = ({ roomId }) => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    socket.on("user-joined", (msg) => {
    setMessages((prev) => [...prev, msg]);
    });
    socket.on("receive-message", (msg) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socket.off("receive-message");
      socket.off("user-joined");
    };
  }, []);

  const sendMessage = () => {
    if (!message) return;

    socket.emit("send-message", {
      roomId,
      message,
    });

    setMessages((prev) => [...prev, message]);
    setMessage("");
  };

  return (
    <div style={{ border: "1px solid gray", padding: "10px" }}>
      <h3>Chat</h3>

      <div style={{ height: "150px", overflowY: "scroll" }}>
        {messages.map((msg, i) => (
          <div key={i}>{msg}</div>
        ))}
      </div>

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
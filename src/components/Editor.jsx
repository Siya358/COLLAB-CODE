import React, { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import socket from "../socket";

const EditorComponent = ({ code, setCode, roomId }) => {
  const [language, setLanguage] = React.useState(63);
  //const [editorCode, setEditorCode] = useState(code || "");
  const [output, setOutput] = useState("");
  const [input, setInput] = React.useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const username = localStorage.getItem("username");

    if (!roomId) return;

    socket.emit("join-room", { roomId, username });

    socket.on("code-update", (newCode, senderId) => {
      if (!newCode) return;

      if (senderId && senderId === socket.id) return;

      setCode(newCode);
    });

    socket.on("room-users", (usersList) => {
      setUsers(usersList);
    });

    return () => {
      socket.off("code-update");
      socket.off("room-users");
    };
  }, [roomId]);

  const handleChange = (value) => {
    if (value === undefined) return; //  prevent crash

    setCode(value);

    socket.emit("code-change", {
      roomId,
      code: value,
      senderId: socket.id,
    });
  };

//post
const runCode = async () => {
  try {
    const response = await fetch("http://localhost:5001/run", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        language_id: language,
        code: code,
        stdin: input,
      }),
    });

    const data = await response.json();

    const result = data.output || data.stdout || data.stderr;

    setOutput(result || "No output returned");
  } catch (err) {
    console.log("Error running code:", err);
    setOutput("Execution error");
  }
};
  return (
    

    <div style={{ display: "flex", flexDirection: "column", height: "80vh", border: "1px solid black" }}>

      <div
        style={{
        padding: "8px",
        marginBottom: "10px",
        background: "#1a1a1a",
        color: "white",
        }}
      >
        <h4>Room Users</h4>

        {users.map((u, index) => (
        <div key={index} style={{ color: "#00ff88" }}>
        • {u}
      </div>
    ))}
  </div>
      <button
        onClick={runCode}
        style={{
          marginBottom: "10px",
          padding: "8px 12px",
          background: "green",
          color: "white",
        }}
      >
        Run Code
      </button>
      <select
        value={language}
        onChange={(e) => setLanguage(Number(e.target.value))}
        style={{
          marginBottom: "10px",
          padding: "6px",
          background: "#222",
          color: "white",
        }}
      >
        <option value={63}>JavaScript</option>
        <option value={71}>Python</option>
        <option value={62}>Java</option>
        <option value={54}>C++</option>
      </select>
      <textarea
        placeholder="Enter input here..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        style={{
          width: "100%",
          height: "80px",
          marginBottom: "10px",
          background: "#222",
          color: "white",
          padding: "10px",
        }}
      />

      
      <Editor
        height="100%"
        language={
          language === 71
          ? "python"
          : language === 62
          ? "java"
          : language === 54
          ? "cpp"
          : "javascript"
        }
        theme="vs-dark"
        value={code || ""}
        value={code ?? ""}
        onChange={handleChange}
      />
      <div
        style={{
    marginTop: "10px",
    padding: "10px",
    background: "#111",
    color: "#00ff88",
    height: "120px",
    overflowY: "auto",
        }}
      >
        <h4>Output:</h4>
        <pre>{output}</pre>
      </div>
    </div>
  );
};

export default EditorComponent;
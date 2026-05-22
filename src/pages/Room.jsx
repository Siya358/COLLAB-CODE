import React, { useState } from "react";
import axios from "axios";
import Editor from "../components/Editor";
import Chat from "../components/Chat";

const Room = () => {
  const [code, setCode] = useState("");
  const [output, setOutput] = useState("");

  // simple room ID (for now)
  const roomId = window.location.pathname.slice(1) || "room1";

  const runCode = async () => {
  try {
    const response = await axios.post(
      "https://judge0-ce.p.rapidapi.com/submissions?base64_encoded=false&wait=true",
      {
        language_id: 63,
        source_code: code,
      },
      {
        headers: {
          "content-type": "application/json",
          "X-RapidAPI-Key": "YOUR_API_KEY",
          "X-RapidAPI-Host": "judge0-ce.p.rapidapi.com",
        },
      }
    );

    setOutput(response.data.stdout || "No Output");
  } catch (error) {
    console.log(error);
    setOutput("Error running code");
  }
  };

  return (
    <div>
      <h2>Room ID: {roomId}</h2>
      <Editor code={code} setCode={setCode} roomId={roomId} />
      <button onClick={runCode}>
        Run Code
      </button>

      <h3>Output:</h3>

      <pre>{output}</pre>
      
      <Chat roomId={roomId} />
    </div>
  );
};

export default Room;
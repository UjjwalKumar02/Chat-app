import { useEffect, useRef, useState } from "react";

function App() {
  const ws = useRef<WebSocket | null>(null);
  const [roomId, setRoomId] = useState("");
  const messageRef = useRef<HTMLInputElement | null>(null);
  const [response, setResponse] = useState<string[]>([]);


  useEffect(() => {
    const socket = new WebSocket("ws://localhost:8080");

    socket.onopen = () => {
      ws.current = socket;
    }

    socket.onmessage = (e) => {
      setResponse((prev) => [...prev, e.data]);
    }
  }, []);


  // Join room
  const onJoin = () => {
    const newRoomId = "Room";

    ws.current?.send(JSON.stringify({
      "type": "join",
      "payload": {
        "roomId": newRoomId
      }
    }));

    setRoomId(newRoomId.toString());
  }


  // Send message
  const onSend = () => {
    ws.current?.send(JSON.stringify({
      "type": "chat",
      "payload": {
        "message": messageRef.current?.value,
        "roomId": roomId
      }
    }))
  }


  return (
    <div className="min-h-screen flex">

      {/* Left-side */}
      <div className="min-w-[50%] flex justify-center items-center gap-4">
        <h1 className="text-xl font-medium tracking-tighter">
          Join a room
        </h1>
        <button
          onClick={onJoin}
          className="bg-purple-500 px-6 py-2 rounded-lg text-white cursor-pointer font-medium"
        >
          Join
        </button>
      </div>

      {/* Right-side */}
      <div className="bg-purple-100 w-[50%] flex flex-col justify-center items-center relative">
        <h1 className="absolute top-0 w-full text-2xl text-center py-4 font-medium tracking-tight">
          {roomId}
        </h1>

        <div className="flex flex-col gap-2">
          {response.map((msg) => (
            <p className="text-center bg-white px-4 py-1 rounded-lg">
              {msg}
            </p>
          ))}
        </div>

        <div className="w-full absolute bottom-20 flex justify-center items-center">
          <input
            ref={messageRef}
            type="text"
            className="bg-white w-[60%] p-2 rounded-l-lg outline-none"
            placeholder="Write your message..."
          />
          <button
            onClick={onSend}
            className="bg-purple-500 px-6 py-2 rounded-r-lg text-white cursor-pointer font-medium"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;

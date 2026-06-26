import { useEffect, useMemo, useState } from "react";
import { Send } from "lucide-react";
import { io } from "socket.io-client";
import { useAuth } from "../context/AuthContext.jsx";

export default function Chat() {
  const { token } = useAuth();
  const [receiver, setReceiver] = useState("");
  const [body, setBody] = useState("");
  const [messages, setMessages] = useState([]);
  const socket = useMemo(() => io(import.meta.env.VITE_SOCKET_URL || "http://localhost:5000", { auth: { token }, autoConnect: false }), [token]);


  useEffect(() => {
    socket.connect();
    const onReceive = (message) => setMessages((items) => [...items, message]);
    const onSent = (message) => setMessages((items) => [...items, message]);

    socket.on("chat:receive", onReceive);
    socket.on("chat:sent", onSent);

    return () => {
      socket.off("chat:receive", onReceive);
      socket.off("chat:sent", onSent);
      socket.disconnect();
    };
  }, [socket]);

  const send = (event) => {
    event.preventDefault();
    socket.emit("chat:send", { receiver, body });
    setBody("");
  };

  return (
    <section className="chat-layout">
      <aside className="side-panel">
        <h1>Real-time Chat</h1>
        <input placeholder="Receiver user ID" value={receiver} onChange={(e) => setReceiver(e.target.value)} />
      </aside>
      <div className="chat-window">
        <div className="messages">{messages.map((message) => <p key={message._id}>{message.body}</p>)}</div>
        <form className="chat-composer" onSubmit={send}>
          <input placeholder="Type message" value={body} onChange={(e) => setBody(e.target.value)} />
          <button className="primary"><Send size={17} /> Send</button>
        </form>
      </div>
    </section>
  );
}

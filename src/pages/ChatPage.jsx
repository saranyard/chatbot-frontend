// import { useEffect, useState } from "react";
// import API from "../services/api";
// import "../App.css";

// export default function ChatPage() {
//   const [message, setMessage] = useState("");
//   const [chat, setChat] = useState([]);
//   const [loading, setLoading] = useState(false);

//   // Load history on page load
//   useEffect(() => {
//     loadHistory();
//   }, []);

//   const loadHistory = async () => {
//     try {
//       const res = await API.get("history/");
//       setChat(res.data);
//     } catch (err) {
//       console.log("History error:", err);
//     }
//   };

//   const sendMessage = async () => {
//     if (!message.trim()) return;

//     const userMsg = message;

//     // show user message instantly
//     const tempChat = [
//       ...chat,
//       { user_message: userMsg, bot_response: "..." },
//     ];
//     setChat(tempChat);

//     setMessage("");
//     setLoading(true);

//     try {
//       const res = await API.post("chat/", {
//         message: userMsg,
//       });

//       // replace last message with real response
//       const updated = [...tempChat];
//       updated[updated.length - 1] = res.data;

//       setChat(updated);
//     } catch (err) {
//       console.log("Send error:", err);
//     }

//     setLoading(false);
//   };

//   return (
//     <div className="chat-wrapper">
//       {/* HEADER */}
//       <div className="chat-header">
//         🤖 AI Chat Assistant
//       </div>

//       {/* CHAT BODY */}
//       <div className="chat-body">
//         {chat.map((c, i) => (
//           <div key={i} className="chat-block">
//             <div className="msg user">
//               <span>🧑</span> {c.user_message}
//             </div>

//             <div className="msg bot">
//               <span>🤖</span> {c.bot_response}
//             </div>
//           </div>
//         ))}

//         {loading && (
//           <div className="typing">
//             AI is thinking...
//           </div>
//         )}
//       </div>

//       {/* INPUT AREA */}
//       <div className="chat-input">
//         <input
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//           placeholder="Type your message..."
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />

//         <button onClick={sendMessage}>
//           Send
//         </button>
//       </div>
//     </div>
//   );
// }



import { useEffect, useState, useRef } from "react";
import API from "../services/api";
import "../App.css";

export default function ChatPage() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  // Load chat history
  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await API.get("history/");
      setChat(res.data);
    } catch (err) {
      console.log("History error:", err);
    }
  };

  // Auto scroll to bottom when chat updates
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat]);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = message;

    // show user message instantly
    const updatedChat = [
      ...chat,
      { user_message: userMsg, bot_response: "..." },
    ];

    setChat(updatedChat);
    setMessage("");
    setLoading(true);

    try {
      const res = await API.post("chat/", {
        message: userMsg,
      });

      // replace last message with AI response
      const newChat = [...updatedChat];
      newChat[newChat.length - 1] = res.data;

      setChat(newChat);
    } catch (err) {
      console.log("Send error:", err);
    }

    setLoading(false);
  };

  return (
    <div className="chat-wrapper">

      {/* HEADER */}
      <div className="chat-header">
        🤖 AI Chat Assistant
      </div>

      {/* CHAT BODY */}
      <div className="chat-body">

        {chat.map((c, i) => (
          <div key={i} className="chat-block">
            <div className="msg user">
              🧑 {c.user_message}
            </div>

            <div className="msg bot">
              🤖 {c.bot_response}
            </div>
          </div>
        ))}

        {/* auto scroll target */}
        <div ref={chatEndRef} />

      </div>

      {/* INPUT BOX */}
      <div className="chat-input">

        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />

        <button onClick={sendMessage}>
          {loading ? "..." : "Send"}
        </button>

      </div>

    </div>
  );
}
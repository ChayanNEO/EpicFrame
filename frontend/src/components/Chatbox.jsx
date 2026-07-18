import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Chatbox = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const toggleChat = () => setIsOpen(!isOpen);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);

    const userText = input.toLowerCase();
    let botReply =
      "I'm not sure what you mean. Try saying 'home', 'birthday', 'wedding', 'anniversary', 'camping', 'virtual', or 'hybrid'.";

    // Match keywords and redirect
    if (userText.includes("home")) {
      botReply = "Taking you back to the Home Page 🏠";
      navigate("/");
    } else if (userText.includes("birthday")) {
      botReply = "Sure! Redirecting you to our Birthday Event Page 🎉";
      navigate("/BirthdayPage");
    } else if (userText.includes("wedding")) {
      botReply = "Lovely choice! Redirecting you to our Wedding Event Page 💍";
      navigate("/WeddingPage");
    } else if (userText.includes("anniversary")) {
      botReply = "How romantic! Redirecting you to our Anniversary Page ❤️";
      navigate("/AnniversaryPage");
    } else if (userText.includes("camping")) {
      botReply = "Great! Redirecting you to our Camping Page ⛺";
      navigate("/CampingPage");
    } else if (userText.includes("virtual")) {
      botReply = "Going digital! Redirecting you to our Virtual Event Page 💻";
      navigate("/VirtualPage");
    } else if (userText.includes("hybrid")) {
      botReply = "Mixing the best of both worlds! Redirecting you to our Hybrid Event Page 🌐";
      navigate("/HybridPage");
    }

    const botMsg = { sender: "bot", text: botReply };
    setMessages((prev) => [...prev, botMsg]);
    setInput("");
  };

  return (
    <div>
      {/* Floating chat button */}
      <div
        onClick={toggleChat}
        style={{
          position: "fixed",
          bottom: "20px",
          right: "20px",
          backgroundColor: "#007bff",
          color: "white",
          borderRadius: "50%",
          width: "60px",
          height: "60px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          fontSize: "24px",
          boxShadow: "0 4px 8px rgba(0,0,0,0.3)",
          zIndex: 9999,
        }}
      >
        💬
      </div>

      {/* Chat window */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            bottom: "90px",
            right: "20px",
            width: "320px",
            height: "400px",
            background: "#fff",
            borderRadius: "15px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            zIndex: 10000,
          }}
        >
          {/* Header */}
          <div
            style={{
              backgroundColor: "#007bff",
              color: "white",
              padding: "12px",
              fontWeight: "bold",
              textAlign: "center",
            }}
          >
            Event Assistant 🤖
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: "10px",
              overflowY: "auto",
              background: "#f9f9f9",
            }}
          >
            {messages.map((msg, i) => (
              <div
                key={i}
                style={{
                  textAlign: msg.sender === "user" ? "right" : "left",
                  margin: "8px 0",
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    padding: "8px 12px",
                    borderRadius: "10px",
                    background:
                      msg.sender === "user" ? "#007bff" : "#e5e5ea",
                    color: msg.sender === "user" ? "white" : "black",
                    maxWidth: "80%",
                    wordWrap: "break-word",
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
          </div>

          {/* Input area */}
          <div style={{ display: "flex", borderTop: "1px solid #ddd" }}>
            <input
              type="text"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                outline: "none",
              }}
            />
            <button
              onClick={handleSend}
              style={{
                background: "#007bff",
                color: "white",
                border: "none",
                padding: "10px 15px",
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chatbox;

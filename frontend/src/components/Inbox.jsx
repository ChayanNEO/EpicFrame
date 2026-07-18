import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getInbox, getThread, sendMessage } from "../services.api/messageApi";

const Inbox = () => {
  const { user } = useAuth();
  const [searchParams] = useSearchParams();
  const [inbox, setInbox] = useState([]);
  const [selected, setSelected] = useState(null); // { id, name }
  const [thread, setThread] = useState([]);
  const [reply, setReply] = useState("");

  const loadInbox = () => getInbox().then((res) => setInbox(res.data));

  useEffect(() => {
    loadInbox();
  }, []);

  const openThread = (id, name) => {
    setSelected({ id, name });
    getThread(id).then((res) => {
      setThread(res.data);
      loadInbox();
    });
  };

  useEffect(() => {
    const withId = searchParams.get("with");
    const withName = searchParams.get("name");
    if (withId) openThread(withId, withName || "Conversation");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!reply.trim() || !selected) return;
    await sendMessage({ recipient: selected.id, body: reply.trim() });
    setReply("");
    getThread(selected.id).then((res) => setThread(res.data));
    loadInbox();
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px", display: "flex", gap: "20px" }}>
      <div style={{ flex: "0 0 260px" }}>
        <h2>Messages</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          {inbox.length === 0 && <li>No conversations yet.</li>}
          {inbox.map((conv) => (
            <li
              key={conv.user._id}
              onClick={() => openThread(conv.user._id, conv.user.name)}
              style={{
                padding: "10px",
                cursor: "pointer",
                background: selected?.id === conv.user._id ? "#eaf3fa" : "#fff",
                borderBottom: "1px solid #eee",
              }}
            >
              <strong>{conv.user.name}</strong>
              {conv.unreadCount > 0 && (
                <span style={{ marginLeft: "8px", color: "#fff", background: "#007bff", borderRadius: "10px", padding: "1px 7px", fontSize: "0.75rem" }}>
                  {conv.unreadCount}
                </span>
              )}
              <div style={{ fontSize: "0.85rem", color: "#666", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {conv.lastMessage.body}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div style={{ flex: 1 }}>
        {selected ? (
          <>
            <h3>{selected.name}</h3>
            <div style={{ height: "350px", overflowY: "auto", border: "1px solid #ddd", borderRadius: "8px", padding: "10px", marginBottom: "10px" }}>
              {thread.map((msg) => (
                <div key={msg._id} style={{ textAlign: msg.sender === user.id ? "right" : "left", margin: "6px 0" }}>
                  <span style={{
                    display: "inline-block",
                    padding: "6px 10px",
                    borderRadius: "10px",
                    background: msg.sender === user.id ? "#007bff" : "#e5e5ea",
                    color: msg.sender === user.id ? "#fff" : "#000",
                    maxWidth: "70%",
                  }}>
                    {msg.body}
                  </span>
                </div>
              ))}
            </div>
            <form onSubmit={handleSend} style={{ display: "flex", gap: "8px" }}>
              <input
                style={{ flex: 1, padding: "8px" }}
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Type a message..."
              />
              <button type="submit">Send</button>
            </form>
          </>
        ) : (
          <p>Select a conversation to view messages.</p>
        )}
      </div>
    </div>
  );
};

export default Inbox;

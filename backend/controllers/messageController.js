import Message from "../models/messageModel.js";
import User from "../models/userModel.js";

export const sendMessage = async (req, res) => {
  try {
    const { recipient, body, event } = req.body;

    if (!recipient || !body) {
      return res.status(400).json({ message: "recipient and body are required" });
    }

    if (recipient === req.user.id) {
      return res.status(400).json({ message: "You can't message yourself" });
    }

    const recipientUser = await User.findById(recipient);
    if (!recipientUser) {
      return res.status(404).json({ message: "Recipient not found" });
    }

    const message = await Message.create({
      sender: req.user.id,
      recipient,
      event: event || null,
      body,
    });

    res.status(201).json(message);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// One row per conversation partner: their info, the most recent message, and how many are unread.
export const getInbox = async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [{ sender: req.user.id }, { recipient: req.user.id }],
    }).sort({ createdAt: -1 });

    const conversations = new Map();
    for (const msg of messages) {
      const otherId =
        msg.sender.toString() === req.user.id ? msg.recipient.toString() : msg.sender.toString();

      if (!conversations.has(otherId)) {
        conversations.set(otherId, { otherId, lastMessage: msg, unreadCount: 0 });
      }
      if (msg.recipient.toString() === req.user.id && !msg.readAt) {
        conversations.get(otherId).unreadCount += 1;
      }
    }

    const otherIds = [...conversations.keys()];
    const users = await User.find({ _id: { $in: otherIds } }, "name email role");
    const usersById = new Map(users.map((u) => [u._id.toString(), u]));

    const inbox = otherIds.map((id) => {
      const conv = conversations.get(id);
      return {
        user: usersById.get(id) || { _id: id, name: "(deleted user)" },
        lastMessage: conv.lastMessage,
        unreadCount: conv.unreadCount,
      };
    });

    inbox.sort((a, b) => new Date(b.lastMessage.createdAt) - new Date(a.lastMessage.createdAt));

    res.status(200).json(inbox);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// The full conversation with one other user. Viewing it marks their
// unread-to-me messages as read.
export const getThread = async (req, res) => {
  try {
    const { with: otherId } = req.query;
    if (!otherId) {
      return res.status(400).json({ message: "with query param is required" });
    }

    await Message.updateMany(
      { sender: otherId, recipient: req.user.id, readAt: null },
      { readAt: new Date() }
    );

    const messages = await Message.find({
      $or: [
        { sender: req.user.id, recipient: otherId },
        { sender: otherId, recipient: req.user.id },
      ],
    }).sort({ createdAt: 1 });

    res.status(200).json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

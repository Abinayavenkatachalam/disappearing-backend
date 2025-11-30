const fs = require("fs");
const path = require("path");
const generateId = require("../utils/generateId");

const filePath = path.join(__dirname, "../data/messages.json");

exports.sendMessage = (req, res) => {
  const { text } = req.body;

  const messages = JSON.parse(fs.readFileSync(filePath));
  const newMessage = {
    id: generateId(),
    text,
    expiresAt: Date.now() + 5000
  };

  messages.push(newMessage);
  fs.writeFileSync(filePath, JSON.stringify(messages));

  res.json({ success: true, message: newMessage });
};

exports.getMessages = (req, res) => {
  let messages = JSON.parse(fs.readFileSync(filePath));

  messages = messages.filter(m => m.expiresAt > Date.now());
  fs.writeFileSync(filePath, JSON.stringify(messages));

  res.json(messages);
};

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";

export default function ChatbotUI() {
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([
    { role: "bot", text: "Hi 👋 I am your Local Business AI Assistant. How can I help you today?" },
  ]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!message.trim()) return;

    const userMsg = { role: "user", text: message };
    setChat((prev) => [...prev, userMsg]);
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("http://127.0.0.1:5000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      const botMsg = { role: "bot", text: data.reply || "No response" };
      setChat((prev) => [...prev, botMsg]);
    } catch (err) {
      setChat((prev) => [
        ...prev,
        { role: "bot", text: "⚠️ Backend not reachable. Check if Flask is running." },
      ]);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-purple-100 flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-2xl"
      >
        <Card className="rounded-2xl shadow-xl">
          <CardContent className="p-6 flex flex-col h-[600px]">
            <h1 className="text-2xl font-bold text-center mb-4">
              🤖 Local Business AI Chatbot
            </h1>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4 pr-2">
              {chat.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`px-4 py-2 rounded-2xl max-w-[75%] text-sm shadow
                      ${
                        msg.role === "user"
                          ? "bg-indigo-500 text-white"
                          : "bg-gray-100 text-gray-800"
                      }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {loading && (
                <p className="text-center text-gray-400 text-sm">Typing...</p>
              )}
            </div>

            {/* Input Area */}
            <div className="flex gap-2">
              <Input
                placeholder="Ask about businesses, services, help..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              />
              <Button onClick={sendMessage} disabled={loading}>
                Send
              </Button>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Send } from "lucide-react";

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", content: input };
    setMessages([...messages, userMessage]);
    setInput("");

    // Simple offline chatbot logic
    const offlineResponses = {
      "hello": "Hi there! How can I assist you?",
      "how to file a complaint?": "To file a complaint, visit your nearest police station or use the online portal.",
      "emergency contact?": "Call 100 for emergencies.",
      "bye": "Goodbye! Stay safe."
    };

    const botReply = offlineResponses[input.toLowerCase()] || "I'm sorry, I don't understand. Please contact the police for further assistance.";
    const botMessage = { role: "bot", content: botReply };
    setMessages((prevMessages) => [...prevMessages, botMessage]);
  };

  return (
    <div className="flex flex-col items-center h-screen bg-gray-100 p-4">
      <Card className="w-full max-w-md shadow-lg rounded-2xl">
        <CardContent className="h-96 overflow-y-auto p-4 flex flex-col">
          {messages.map((msg, index) => (
            <div key={index} className={`my-1 p-2 rounded-xl ${msg.role === "user" ? "bg-blue-500 text-white self-end" : "bg-gray-200 text-black self-start"}`}>
              {msg.content}
            </div>
          ))}
        </CardContent>
      </Card>
      <div className="flex w-full max-w-md mt-4">
        <Input
          type="text"
          placeholder="Type your message..."
          className="flex-1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === "Enter" && sendMessage()}
        />
        <Button onClick={sendMessage} className="ml-2" variant="primary">
          <Send size={20} />
        </Button>
      </div>
    </div>
  );
};

export default Chatbot;

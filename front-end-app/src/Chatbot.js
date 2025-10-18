
import React, { useState } from "react";
import axios from "axios";

const Chatbot = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");

    const sendMessage = async () => {
        if (!input.trim()) return; // Prevent empty messages

        // Add user message to chat
        setMessages((prev) => [...prev, { text: input, sender: "user" }]);

        try {
            const response = await axios.post("http://localhost:5000/chat", { message: input });
            const botMessage = { text: response.data.response, sender: "bot" };

            // Update chat with bot response
            setMessages((prev) => [...prev, { text: input, sender: "user" }, botMessage]);
        } catch (error) {
            console.error("Error sending message:", error);
        }

        setInput(""); // Clear input field
    };

    return (
        <div className="chat-container">
            <div className="chat-box">
                {messages.map((msg, index) => (
                    <div key={index} className={msg.sender}>
                        {msg.text}
                    </div>
                ))}
            </div>
            <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a police-related question..."
                onKeyPress={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
        </div>
    );
};

export default Chatbot;
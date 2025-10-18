const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

// Load the police data JSON file
const policeData = JSON.parse(fs.readFileSync("public/police_data.json", "utf-8"));

// Function to find the best response
function getResponse(userQuery) {
    userQuery = userQuery.toLowerCase().trim(); // Normalize input

    for (let key in policeData) {
        if (userQuery.includes(key.toLowerCase())) {
            return policeData[key];
        }
    }

    return "Sorry, I don't have an answer for that. Please contact your nearest police station for more details.";
}

// API Endpoint for chatbot
app.post("/chat", (req, res) => {
    if (!req.body.message) {
        return res.status(400).json({ response: "Invalid request" });
    }

    const userMessage = req.body.message;
    const botResponse = getResponse(userMessage);
    
    res.json({ response: botResponse });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});

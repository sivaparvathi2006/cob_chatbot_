import React, { useState, useEffect } from "react";
import "./App.css";

// Define categories with multiple variations
const responseMapping = [
    {keywords: ["hello","Hello","HI","HELLO","Hi","hi"],response:"Hi. I am here to help you"},
    {keywords:["Call police","call police","Call Police"],response: "Already I contacted the police station"},
    {keywords:["I have been kidnapped, they want money"],response:"Stay calm. Try to keep them talking. If possible, subtly share your location through sound or landmarks."},
    {keywords:["They are asking for ransom, what should I do?"],response:"Avoid confirming any payment. Stall for time and try to negotiate while someone alerts the authorities."},
    {keywords:["Im trapped, they are demanding 5 lakh"],response:"Speak slowly, pretend you need to contact someone, and provide hints about your location."},
    {keywords:["They have taken me somewhere unknown"],response:"Listen carefully to background sounds. Try to find any clues about your location."},
    {keywords:["My parents hit me every day, what should I do?"],response:"You have the right to be safe. Call 1098 for immediate help or talk to a trusted teacher or police officer."},
    {keywords:["Steps to file an FIR?","Steps to file an FIR"],response:"Go to the police station, provide information about the crime, and request an FIR copy."},
    {keywords:["How long does it take to file a police complaint?","How long does it take to file a police complaint"],response:"Filing a complaint usually takes 10-30 minutes, but investigations may take longer."},
    {keywords:["how Investigation Begins","how investigation Begins"],response:"The police start an investigation, collect evidence, record witness statements, and examine the crime scene."},
    {keywords:["I am interested in understanding how the police station and cases works"],response:"sure! I can help you. Ask me your doubts"},
    { keywords:["Help! I'm kidnapped and can't call anyone!"],response:"Try to send coded messages in a way that doesnt alert them. Use numbers or unrelated topics to hint at your situation."},
    { keywords: ["file a complaint", "how to file a complaint", "filing a complaint", "register complaint", "want to complain","make a complaint","make a complain"], response: "You can file a complaint at your nearest police station or online at https://police-portal.gov.in." },
    { keywords: ["emergency","help","EMERGENCY","Emergency"," help me","HELP ME","HELP","Help"], response: "How can I help you." },
    {keywords:["they kidnapped me for money","They kidnapped me for money"],response:"okay. Please relax. We are here to help you."},
    {keywords:["how to escape when someone kidnapped me"], response: "Look for any possible escape routes, landmarks, or ways to signal for help. If you have a phone, secretly try to call or message someone with your location. Try to leave clues behind (like dropped personal items). If you are in a vehicle, look for opportunities to jump out safely at a stop. In case of confrontation, use self-defense techniques and create noise to attract attention. Always cooperate when necessary to avoid harm but look for an opportunity to escape."},
  { keywords: ["emergency contact", "police helpline", "emergency number","I am in Danger","I am in danger","Danger","danger","Helpline","helpline"], response: "Call 100 for police emergencies or click on the top right call button, 101 for fire, and 102 for ambulance. If you are not able to make call explain what danger." },
  { keywords: ["cyber crime", "online fraud", "hacked account","what is cyber crime?","what is cyber crime"], response: "Cybercrime involves crimes committed using the internet, such as fraud, hacking, and online harassment." },
  { keywords: ["report lost item", "lost my item", "lost something","I lost my gold chain","I lost my costliest watch",], response: "Visit the nearest police station and file a lost item report with valid details." },
  { keywords: ["theft", "stolen", "robbery"], response: "Immediately report the theft to the police and provide details of the stolen items." },
  { keywords: ["murder", "homicide"], response: "Murder is a serious crime under Section 302 of IPC. If you witness a murder, call the police at 100 immediately." },
  { keywords: ["rape", "sexual assault"], response: "Rape is a punishable offense under Section 376 of IPC. Report to the police or a women’s helpline (1091)." },
  { keywords: ["child abuse", "abused child", "harm to child"], response: "Child abuse is a criminal offense under the POCSO Act. Report it at 1098 (Child Helpline)." },
  { keywords: ["child labour", "child working", "illegal child labor"], response: "Child labor is illegal under the Child Labour Prohibition Act. Report to 1098 or the police." },
  { keywords: ["public nuisance", "disturbance", "trouble in public"], response: "Any act disturbing public peace is punishable under Section 268 of IPC." },
  { keywords: ["animal abuse", "hurt animals", "animal cruelty","Hurt animals","Hurting animals","Hurt animals"], response: "Hurting animals is punishable under the Prevention of Cruelty to Animals Act, 1960." },
  { keywords: ["police case process", "how police cases work", "steps in police case"], response: "A police case starts with an FIR, investigation, and court trial." },
  { keywords: ["divorce case", "divorce process", "how long does divorce take"], response: "Divorce cases take 6 months to several years depending on mutual consent." },
  { keywords: ["kidnapping emergency", "what to do in kidnapping", "kidnap","I am kidnapped","Someone kidnapped me"], response: "Stay calm, observe surroundings, and try to alert authorities via phone or signals." },
  { keywords: ["escape from danger", "how to escape", "run from danger","how to escape from this","how to escape from the kidnapped place"], response: "Attract attention, look for exits, and use self-defense techniques if necessary." },
];

const getResponse = (input) => {
    const formattedInput = input.toLowerCase().trim();
  
    for (const { keywords, response } of responseMapping) {
      if (keywords.some(keyword => formattedInput === keyword.toLowerCase())) {
        return response;
      }
    }
  
    console.log("No match found for:", formattedInput);  // Debugging Line
    return "Sorry, I don't know that. Please contact your nearest police station.";
  };
  

function App() {
  const [mode, setMode] = useState(localStorage.getItem("mode") || "light");
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    document.body.className = mode;
    localStorage.setItem("mode", mode);
  }, [mode]);

  const toggleMode = () => {
    setMode(mode === "light" ? "dark" : "light");
  };

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMessage = { text: input, sender: "user" };
    const botResponse = { text: getResponse(input), sender: "bot" };

    setMessages([...messages, userMessage, botResponse]);
    setInput("");
  };

  return (
    <div className="app-container">
      <button className="call-button" onClick={() => window.location.href = "tel:100"}>
        Call Police
      </button>

      <button className="theme-button" onClick={toggleMode}>
        {mode === "light" ? "🌙 Dark Mode" : "☀ Light Mode"}
      </button>

      <div className="chat-container">
        <div className="chat-box">
          {messages.map((msg, index) => (
            <div key={index} className={`message ${msg.sender}`}>{msg.text}</div>
          ))}
        </div>

        <div className="input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask a police-related question..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
}

export default App;

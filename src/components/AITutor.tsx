import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  Cpu, 
  Sparkles, 
  HelpCircle,
  MessageSquare,
  Bookmark,
  RefreshCw,
  Clock,
  Compass
} from "lucide-react";
import { Message } from "../types";

interface AITutorProps {
  initialQuery?: string;
  activeSubjectName?: string;
}

export default function AITutor({ initialQuery, activeSubjectName }: AITutorProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "Hello! I am your personal KTU Learning Companion. Ask me any conceptual question about your S3/S4 courses, coding, or syllabus exam questions, and select my teaching mode on the right!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"professor" | "friend" | "exam" | "kid" | "malayalam">("friend");
  const [subject, setSubject] = useState(activeSubjectName || "Data Structures and Algorithms");
  const [isLoading, setIsLoading] = useState(false);
  
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Focus initial query if passed
  useEffect(() => {
    if (initialQuery) {
      handleSendMessage(initialQuery);
    }
  }, [initialQuery]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || input;
    if (!textToSend.trim()) return;

    const userMessage: Message = {
      id: Math.random().toString(),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject,
          moduleName: "Active Topic",
          topic: "Core Concept",
          message: textToSend,
          mode,
          history: messages.slice(-6) // Send recent message window for context
        })
      });

      const data = await response.json();
      
      const aiMessage: Message = {
        id: Math.random().toString(),
        sender: "ai",
        text: data.error || data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: Math.random().toString(),
        sender: "ai",
        text: "Apologies! I am currently unable to contact the backend service. Please check your network or environment credentials.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(true);
      setTimeout(() => setIsLoading(false), 200);
    }
  };

  const sampleQuestions = [
    "What is dynamic method dispatch in Java and how does JVM resolve it?",
    "Explain standard Big-O worst-cases for binary search vs linear search.",
    "Difference between BCNF and 3NF database normalization?",
    "Show me a DFA that accepts language over {0,1} ending with 01."
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display font-black text-3xl text-white">Syllabus Aware AI Tutor</h2>
        <p className="text-slate-400 text-sm">Ask academic questions, resolve textbook assignments, and toggle custom explanation modes.</p>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Chat Section (Span 3) */}
        <div className="lg:col-span-3 glass-card rounded-3xl flex flex-col h-[520px] overflow-hidden shadow-2xl relative">
          
          {/* Chat Messages */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div className={`max-w-[75%] rounded-2xl p-4 space-y-1.5 ${
                  msg.sender === "user" 
                    ? "bg-blue-600 text-white rounded-br-none shadow-lg shadow-blue-500/20" 
                    : "bg-white/5 border border-white/5 text-slate-100 rounded-bl-none font-light leading-relaxed backdrop-blur-md"
                }`}>
                  <p className="text-xs md:text-sm whitespace-pre-wrap">{msg.text}</p>
                  <span className="text-[10px] text-slate-400 block text-right font-mono">{msg.timestamp}</span>
                </div>
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 border border-white/5 rounded-2xl rounded-bl-none p-4 text-xs text-slate-400 flex items-center space-x-2 backdrop-blur-md">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-purple-400" />
                  <span>AI Tutor is drafting an exam-winning response...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick inputs */}
          <div className="p-3 bg-white/5 border-t border-white/5 flex gap-2 overflow-x-auto whitespace-nowrap backdrop-blur-md">
            {sampleQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q)}
                className="px-3 py-1.5 bg-white/5 hover:bg-white/10 transition text-[10px] font-semibold text-slate-300 rounded-lg border border-white/5"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div className="p-4 bg-white/5 border-t border-white/5 flex items-center gap-3 backdrop-blur-md">
            <input 
              type="text" 
              placeholder="Ask anything about the KTU syllabus..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 glass-input rounded-xl px-4 py-3.5 text-xs text-white focus:outline-none"
            />
            <button 
              onClick={() => handleSendMessage()}
              className="p-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition active:scale-95 shrink-0 shadow-lg shadow-blue-500/20"
            >
              <Send className="w-4 h-4 fill-white" />
            </button>
          </div>

        </div>

        {/* Configurations Side panel (Span 1) */}
        <div className="space-y-6">
          
          {/* Persona selector */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider">Tutor Persona Mode</h3>
            
            <div className="space-y-2">
              {[
                { id: "friend", name: "Peer Senior Study-Buddy", desc: "Casually simple English analogies" },
                { id: "professor", name: "KTU Senior Professor", desc: "Rigorous reference terms & academic depth" },
                { id: "exam", name: "Exam Strategy Coach", desc: "Concise bulleted marking-schemes" },
                { id: "kid", name: "5-Year-Old Mode (ELI5)", desc: "Intuitive everyday objects logic" },
                { id: "malayalam", name: "Malayalam / Manglish Classroom", desc: "Mixed college teaching style" }
              ].map((p) => {
                const isSelected = mode === p.id;
                return (
                  <div
                    key={p.id}
                    onClick={() => setMode(p.id as any)}
                    className={`p-3 border rounded-2xl cursor-pointer transition text-left select-none backdrop-blur-md ${
                      isSelected 
                        ? "bg-purple-500/10 border-purple-500/20 text-purple-300" 
                        : "bg-white/5 border border-white/5 text-slate-400 hover:border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <h4 className="text-xs font-bold font-display">{p.name}</h4>
                    <p className="text-[10px] text-slate-500 mt-0.5">{p.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Context subject binding */}
          <div className="glass-card p-5 rounded-3xl space-y-3">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider">Active Subject Context</h4>
            <select 
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
            >
              <option value="Data Structures and Algorithms">Data Structures and Algorithms</option>
              <option value="Object Oriented Programming (Java)">Object Oriented Programming (Java)</option>
              <option value="Database Management Systems">Database Management Systems</option>
              <option value="Operating Systems">Operating Systems</option>
              <option value="Theory of Computation">Theory of Computation</option>
            </select>
          </div>

        </div>

      </div>
    </div>
  );
}

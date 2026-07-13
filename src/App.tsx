import React, { useState, useEffect } from "react";
import LandingPage from "./components/LandingPage";
import Dashboard from "./components/Dashboard";
import SemesterGrid from "./components/SemesterGrid";
import SubjectDetail from "./components/SubjectDetail";
import VisualLearning from "./components/VisualLearning";
import CodingPlayground from "./components/CodingPlayground";
import AITutor from "./components/AITutor";
import StudyPlanner from "./components/StudyPlanner";
import { semesterList } from "./data/syllabus";
import { Semester, Subject } from "./types";
import { 
  Home, 
  Layers, 
  BookOpen, 
  Compass, 
  Code, 
  Cpu, 
  Sparkles, 
  Flame, 
  X, 
  MessageSquare, 
  Send, 
  Settings, 
  LogOut,
  ChevronRight,
  BookOpenCheck
} from "lucide-react";

export default function App() {
  const [view, setView] = useState<"landing" | "dashboard" | "semester" | "subjects" | "visual" | "playground" | "aitutor" | "planner">("landing");
  const [studentName, setStudentName] = useState("");
  const [selectedSemesterNum, setSelectedSemesterNum] = useState(3);
  const [selectedSubject, setSelectedSubject] = useState<Subject | null>(null);

  // Metadata routing helpers
  const [playgroundMetadata, setPlaygroundMetadata] = useState<any>(null);
  const [visualMetadata, setVisualMetadata] = useState<any>(null);
  const [tutorMetadata, setTutorMetadata] = useState<any>(null);

  // Floating AI Tutor Assist Overlay
  const [showFloatingChat, setShowFloatingChat] = useState(false);
  const [floatingInput, setFloatingInput] = useState("");
  const [floatingHistory, setFloatingHistory] = useState<{ sender: "user" | "ai"; text: string }[]>([
    { sender: "ai", text: "Hi! I am your quick assist tutor. Ask me any immediate doubt about your active S3 syllabus modules!" }
  ]);
  const [isFloatingLoading, setIsFloatingLoading] = useState(false);

  useEffect(() => {
    const cachedName = localStorage.getItem("studentName");
    if (cachedName) {
      setStudentName(cachedName);
      setView("dashboard");
    }
  }, []);

  const handleStart = (guestMode: boolean) => {
    const name = guestMode ? "Guest Student" : "Alka";
    setStudentName(name);
    setView("dashboard");
  };

  const handleLogout = () => {
    localStorage.removeItem("studentName");
    setStudentName("");
    setView("landing");
  };

  // Safe router navigation with parameter transfers
  const handleNavigate = (section: string, metadata?: any) => {
    if (section === "visual") {
      setVisualMetadata(metadata);
      setView("visual");
    } else if (section === "playground") {
      setPlaygroundMetadata(metadata);
      setView("playground");
    } else if (section === "aitutor") {
      setTutorMetadata(metadata);
      setView("aitutor");
    } else if (section === "subjects") {
      // default to first subject in selected semester
      const activeSem = semesterList.find(s => s.number === selectedSemesterNum) || semesterList[2];
      setSelectedSubject(activeSem.subjects[0] || null);
      setView("subjects");
    } else {
      setView(section as any);
    }
  };

  // Trigger floating assistant question
  const handleFloatingSend = async () => {
    if (!floatingInput.trim()) return;
    const currentInput = floatingInput;
    setFloatingHistory(prev => [...prev, { sender: "user", text: currentInput }]);
    setFloatingInput("");
    setIsFloatingLoading(true);

    try {
      const activeSem = semesterList.find(s => s.number === selectedSemesterNum) || semesterList[2];
      const activeSubjectName = selectedSubject?.name || (activeSem.subjects[0]?.name || "General engineering syllabus");

      const response = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subject: activeSubjectName,
          moduleName: "General active module",
          topic: "Quick Query",
          message: currentInput,
          mode: "friend",
          history: floatingHistory.slice(-4)
        })
      });

      const data = await response.json();
      setFloatingHistory(prev => [...prev, { sender: "ai", text: data.text || data.error }]);
    } catch (e) {
      setFloatingHistory(prev => [...prev, { sender: "ai", text: "Oops, quick helper can't reach the server keys." }]);
    } finally {
      setIsFloatingLoading(false);
    }
  };

  if (view === "landing") {
    return <LandingPage onStart={handleStart} />;
  }

  const activeSem = semesterList.find(s => s.number === selectedSemesterNum) || semesterList[2];

  return (
    <div className="min-h-screen bg-[#080914] text-white font-sans flex flex-col md:flex-row relative overflow-x-hidden">
      
      {/* Background Mesh Gradient Glows */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[130px] animate-pulse duration-[10s]"></div>
        <div className="absolute bottom-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-600/8 rounded-full blur-[120px] animate-pulse duration-[12s]"></div>
        <div className="absolute top-[40%] left-[30%] w-[450px] h-[450px] bg-cyan-500/6 rounded-full blur-[110px]"></div>
      </div>

      {/* 1. SIDEBAR NAVIGATION PANEL */}
      <aside className="w-full md:w-64 glass-dark border-r border-white/5 flex flex-col justify-between shrink-0 p-5 space-y-8 z-20">
        
        <div className="space-y-6">
          {/* Brand header */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl shadow-lg shadow-blue-500/15">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-black text-lg tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              KTU AI Portal
            </span>
          </div>

          {/* Student Profile summary */}
          <div className="p-3 bg-white/5 border border-white/5 rounded-xl space-y-2 backdrop-blur-md">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-display font-bold text-white text-xs shadow-md shadow-blue-500/20">
                {studentName[0] || "S"}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-white truncate">{studentName}</h4>
                <span className="text-[10px] text-slate-400 block font-medium">Active: Semester {selectedSemesterNum}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-[10px] font-semibold text-slate-300 font-mono pt-1 border-t border-white/5">
              <span className="flex items-center gap-1 text-amber-400">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500 animate-pulse" />
                <span>6 Day Streak</span>
              </span>
              <span>Lvl 4 Scholar</span>
            </div>
          </div>

          {/* Navigation Items */}
          <nav className="space-y-1">
            {[
              { id: "dashboard", icon: <Home className="w-4 h-4" />, name: "Dashboard" },
              { id: "semester", icon: <Layers className="w-4 h-4" />, name: "Syllabus Horizons" },
              { id: "subjects", icon: <BookOpen className="w-4 h-4" />, name: "Subjects Portal" },
              { id: "visual", icon: <Compass className="w-4 h-4" />, name: "Dynamic Lab" },
              { id: "playground", icon: <Code className="w-4 h-4" />, name: "Code Playground" },
              { id: "aitutor", icon: <Cpu className="w-4 h-4" />, name: "Syllabus AI Tutor" },
              { id: "planner", icon: <Sparkles className="w-4 h-4" />, name: "AI Study Planner" }
            ].map((item) => {
              const isSelected = view === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavigate(item.id)}
                  className={`w-full px-4 py-3 rounded-xl text-left text-xs font-bold transition flex items-center justify-between group ${
                    isSelected 
                      ? "bg-white/10 text-blue-300 border border-white/10 shadow-md backdrop-blur-md" 
                      : "text-slate-400 hover:text-slate-200 border border-transparent hover:bg-white/5"
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className={`${isSelected ? "text-blue-400" : "text-slate-500 group-hover:text-slate-400"}`}>
                      {item.icon}
                    </div>
                    <span>{item.name}</span>
                  </div>
                  <ChevronRight className="w-3 h-3 text-slate-500 opacity-0 group-hover:opacity-100 transition duration-150" />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Logout */}
        <button 
          onClick={handleLogout}
          className="w-full px-4 py-3 bg-white/5 hover:bg-red-950/25 hover:text-red-400 hover:border-red-500/20 rounded-xl text-xs font-bold transition flex items-center space-x-3 border border-white/5 text-slate-400"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Workspace</span>
        </button>

      </aside>

      {/* 2. MAIN ACTIVE PANEL DISPLAY WORKSPACE */}
      <main className="flex-1 bg-transparent p-6 md:p-10 relative overflow-y-auto max-w-7xl mx-auto w-full z-10">
        {view === "dashboard" && (
          <Dashboard 
            onNavigate={handleNavigate} 
            studentName={studentName}
            semesterList={semesterList}
            onSelectSemester={setSelectedSemesterNum}
            selectedSemesterNum={selectedSemesterNum}
          />
        )}

        {view === "semester" && (
          <SemesterGrid 
            semesterList={semesterList}
            onSelectSemester={(num) => {
              setSelectedSemesterNum(num);
              setView("subjects");
            }}
            selectedSemesterNum={selectedSemesterNum}
          />
        )}

        {view === "subjects" && (
          selectedSubject ? (
            <SubjectDetail 
              subject={selectedSubject} 
              onBack={() => setView("dashboard")}
              onNavigate={handleNavigate}
            />
          ) : (
            <div className="space-y-4">
              <h2 className="font-display font-black text-2xl text-white">Course Syllabus Subjects</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {activeSem.subjects.map((sub) => (
                  <div 
                    key={sub.id} 
                    onClick={() => {
                      setSelectedSubject(sub);
                      setView("subjects");
                    }}
                    className="p-6 glass-card-interactive rounded-3xl cursor-pointer transition space-y-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-blue-400 font-mono">{sub.code}</span>
                      <h3 className="font-display font-bold text-lg text-white mt-1">{sub.name}</h3>
                    </div>
                    <div className="flex justify-between items-center text-xs text-slate-400">
                      <span>{sub.credits} Credits • {sub.difficulty}</span>
                      <span className="text-blue-400 font-semibold">Explore Syllabus →</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )
        )}

        {view === "visual" && (
          <VisualLearning initialAnimation={visualMetadata} />
        )}

        {view === "playground" && (
          <CodingPlayground 
            initialCode={playgroundMetadata?.code} 
            initialLanguage={playgroundMetadata?.language}
            initialExplanation={playgroundMetadata?.explanation}
            initialViva={playgroundMetadata?.viva}
          />
        )}

        {view === "aitutor" && (
          <AITutor 
            initialQuery={tutorMetadata?.initialQuery} 
            activeSubjectName={selectedSubject?.name}
          />
        )}

        {view === "planner" && (
          <StudyPlanner />
        )}
      </main>

      {/* 3. PERSISTENT FLOATING QUICK-ASSIST AI BUTTON */}
      <div className="fixed bottom-6 right-6 z-40">
        {!showFloatingChat ? (
          <button 
            onClick={() => setShowFloatingChat(true)}
            className="p-4 bg-gradient-to-tr from-blue-600 to-purple-600 text-white rounded-2xl shadow-xl hover:scale-105 active:scale-95 transition flex items-center space-x-2 border border-blue-500/20 group"
          >
            <Cpu className="w-5 h-5 fill-white group-hover:rotate-12 transition duration-200" />
            <span className="text-xs font-bold uppercase tracking-wider hidden sm:block">Ask Quick AI</span>
          </button>
        ) : (
          <div className="glass-dark border border-white/10 w-80 sm:w-96 rounded-3xl shadow-2xl flex flex-col h-[400px] overflow-hidden backdrop-blur-2xl">
            {/* Header */}
            <div className="bg-white/5 px-4 py-3.5 border-b border-white/5 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                <span className="text-xs font-bold tracking-wider text-slate-200">KTU QUICK HELP</span>
              </div>
              <button 
                onClick={() => setShowFloatingChat(false)}
                className="text-slate-400 hover:text-white transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {floatingHistory.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`p-3 rounded-2xl text-xs max-w-[85%] ${
                    m.sender === "user" 
                      ? "bg-blue-600 text-white rounded-br-none shadow-md shadow-blue-500/10" 
                      : "bg-white/5 text-slate-200 border border-white/5 rounded-bl-none"
                  }`}>
                    {m.text}
                  </div>
                </div>
              ))}
              {isFloatingLoading && (
                <div className="text-[10px] text-slate-400 font-mono animate-pulse flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                  <span>Tutor helper is thinking...</span>
                </div>
              )}
            </div>

            {/* Input Footer */}
            <div className="p-3 bg-white/5 border-t border-white/5 flex gap-2">
              <input 
                type="text" 
                placeholder="Ask active concept..."
                value={floatingInput}
                onChange={(e) => setFloatingInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleFloatingSend()}
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-blue-500/50"
              />
              <button 
                onClick={handleFloatingSend}
                className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition shadow-md shadow-blue-500/15"
              >
                <Send className="w-3.5 h-3.5 fill-white" />
              </button>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

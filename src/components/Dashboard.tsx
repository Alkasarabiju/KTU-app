import React, { useState, useEffect } from "react";
import { 
  Flame, 
  Zap, 
  Search, 
  Play, 
  Clock, 
  Settings, 
  Compass, 
  Code, 
  Cpu, 
  BookOpen, 
  FileText, 
  Trophy, 
  Bookmark, 
  ArrowRight,
  Sparkles,
  CheckCircle,
  HelpCircle,
  Bell
} from "lucide-react";
import { Semester, Subject } from "../types";

interface DashboardProps {
  onNavigate: (section: string, metadata?: any) => void;
  studentName: string;
  semesterList: Semester[];
  onSelectSemester: (semNum: number) => void;
  selectedSemesterNum: number;
}

export default function Dashboard({ 
  onNavigate, 
  studentName, 
  semesterList, 
  onSelectSemester, 
  selectedSemesterNum 
}: DashboardProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [goals, setGoals] = useState([
    { id: 1, text: "Solve Infix to Postfix Lab program in C", done: false },
    { id: 2, text: "Complete Quiz for Java Polymorphism module", done: true },
    { id: 3, text: "Ask AI Tutor about BCNF vs 3NF differences", done: false }
  ]);
  const [streak, setStreak] = useState(6); // STUDY STREAK!
  const [xp, setXp] = useState(1240); // Gamification!
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Upcoming Java Lab assignment due in 2 days", date: "Today" },
    { id: 2, text: "New PYQ Prediction uploaded for DBMS Module 2", date: "Yesterday" }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  // Keyboard shortcut Ctrl+K focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.getElementById("universal-search-input");
        searchInput?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const selectedSem = semesterList.find(s => s.number === selectedSemesterNum) || semesterList[2];

  const handleGoalToggle = (id: number) => {
    setGoals(goals.map(g => g.id === id ? { ...g, done: !g.done } : g));
    if (!goals.find(g => g.id === id)?.done) {
      setXp(prev => prev + 50); // reward XP for complete!
    } else {
      setXp(prev => Math.max(0, prev - 50));
    }
  };

  const getGreeting = () => {
    const hrs = new Date().getHours();
    if (hrs < 12) return "Good Morning";
    if (hrs < 17) return "Good Afternoon";
    return "Good Evening";
  };

  // Filtered universal search logic mock
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    // Route to Search outcome (AI Tutor search is perfect!)
    onNavigate("aitutor", { initialQuery: searchQuery });
  };

  return (
    <div className="space-y-8 pb-12">
      {/* Search Header Row */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-extrabold text-3xl md:text-4xl tracking-tight text-white flex items-center gap-2">
            <span>{getGreeting()}, {studentName}</span>
            <span className="text-yellow-400">👋</span>
          </h2>
          <p className="text-slate-400 text-sm mt-1">Let's dominate your KTU exams today.</p>
        </div>

        {/* Universal Search & Alerts */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <form onSubmit={handleSearchSubmit} className="relative w-full md:w-[320px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              id="universal-search-input"
              type="text" 
              placeholder="Search notes, labs, codes... (Ctrl+K)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full glass-input rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none placeholder-slate-400"
            />
          </form>

          {/* Alert Bell */}
          <div className="relative">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2.5 glass border border-white/10 hover:bg-white/10 rounded-xl transition text-slate-300 relative backdrop-blur-md"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-ping"></span>
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 glass-dark border border-white/10 rounded-2xl p-4 shadow-2xl z-50 space-y-3 backdrop-blur-2xl">
                <h4 className="font-display font-bold text-sm text-white">Notifications</h4>
                <div className="space-y-2">
                  {notifications.map(n => (
                    <div key={n.id} className="p-2.5 bg-white/5 rounded-xl space-y-1 border border-white/5">
                      <p className="text-xs text-slate-300 font-light">{n.text}</p>
                      <span className="text-[10px] text-slate-500 block">{n.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Gamification Streak & XP Banner */}
      <div className="bg-gradient-to-r from-blue-500/5 via-white/5 to-purple-500/5 border border-white/10 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl relative overflow-hidden backdrop-blur-xl">
        <div className="absolute inset-0 bg-grid-white opacity-5 pointer-events-none"></div>
        <div className="flex items-center space-x-4">
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 flex items-center justify-center">
            <Flame className="w-8 h-8 text-amber-500 animate-pulse" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">{streak} Day Study Streak!</h3>
            <p className="text-xs text-slate-400 mt-0.5">Keep learning daily to level up and unlock exclusive premium themes.</p>
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-center md:text-right">
            <span className="text-2xl font-display font-black text-blue-400">{xp}</span>
            <span className="text-xs text-slate-500 block font-semibold uppercase tracking-wider">Total XP Earned</span>
          </div>
          <div className="px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl shadow-md font-display font-bold text-sm text-white">
            Level 4 Scholar
          </div>
        </div>
      </div>

      {/* Main Grid: Left Status + Content, Right Side Panels */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column (Span 2) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Continue Learning Area */}
          <div className="glass-card p-6 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Continue Learning</span>
              </span>
              <span className="text-xs text-slate-400 font-mono">PCCST303 Module 1</span>
            </div>

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-display font-bold text-xl text-white">Stacks, Queues, & DEQUE</h4>
                <p className="text-sm text-slate-400 mt-1">APJ Abdul Kalam Technological University syllabus core.</p>
              </div>
              <button 
                onClick={() => onNavigate("visual", "stack_queue")}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm px-5 py-3 rounded-xl flex items-center justify-center space-x-1.5 shadow-lg shadow-blue-500/20 active:scale-95 duration-100 transition"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Resume Visualization</span>
              </button>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs font-mono text-slate-400">
                <span>Overall Module Completion</span>
                <span>60% Completed</span>
              </div>
              <div className="w-full bg-white/5 border border-white/5 rounded-full h-2 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>
          </div>

          {/* Quick Shortcuts Bento */}
          <div className="space-y-4">
            <h3 className="font-display font-bold text-lg text-white">Quick Navigation Bento</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <button 
                onClick={() => onNavigate("aitutor")}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-blue-500/10 rounded-xl inline-block text-blue-400 group-hover:scale-110 transition duration-150">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Ask AI Tutor</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Syllabus-aware chats.</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate("visual")}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-purple-500/10 rounded-xl inline-block text-purple-400 group-hover:scale-110 transition duration-150">
                  <Compass className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Visual Learning</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Interactive code loops.</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate("playground")}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-cyan-500/10 rounded-xl inline-block text-cyan-400 group-hover:scale-110 transition duration-150">
                  <Code className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">Coding Arena</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Step execution tracing.</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate("subjects")}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-green-500/10 rounded-xl inline-block text-green-400 group-hover:scale-110 transition duration-150">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">KTU Syllabus Map</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Node roadmaps & notes.</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate("planner")}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-amber-500/10 rounded-xl inline-block text-amber-400 group-hover:scale-110 transition duration-150">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">AI Study Planner</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Custom daily schematics.</p>
                </div>
              </button>

              <button 
                onClick={() => onNavigate("subjects", { initialTab: "pyqs" })}
                className="p-4 glass-card-interactive rounded-2xl text-left space-y-3 duration-150 group"
              >
                <div className="p-2.5 bg-pink-500/10 rounded-xl inline-block text-pink-400 group-hover:scale-110 transition duration-150">
                  <FileText className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm text-white">University PYQs</h4>
                  <p className="text-xs text-slate-400 mt-0.5">Solve exam problems.</p>
                </div>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Goal trackers, Target Semester, Upcoming exams */}
        <div className="space-y-8">
          
          {/* Semester Selector Card */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider">Academic Horizon</h3>
            <div className="space-y-3">
              <label className="text-xs text-slate-400 block">Active Study Semester</label>
              <select 
                value={selectedSemesterNum} 
                onChange={(e) => onSelectSemester(Number(e.target.value))}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50"
              >
                {semesterList.map(s => (
                  <option key={s.number} value={s.number} className="bg-slate-900 text-white">Semester {s.number} ({s.number === 3 || s.number === 4 ? s.difficulty + " Difficulty" : "Available"})</option>
                ))}
              </select>
              <div className="p-3 bg-white/5 rounded-xl border border-white/5 flex items-center justify-between text-xs text-slate-300">
                <span>Semester Completion</span>
                <span className="font-bold text-white">{selectedSem.completionRate}%</span>
              </div>
            </div>
          </div>

          {/* Today's Goals checklist */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider">Today's Goals</h3>
              <span className="text-xs text-blue-400 font-bold">+50 XP each</span>
            </div>
            
            <div className="space-y-3">
              {goals.map(g => (
                <div 
                  key={g.id} 
                  onClick={() => handleGoalToggle(g.id)}
                  className={`p-3 border rounded-xl flex items-center justify-between gap-3 cursor-pointer transition select-none ${
                    g.done 
                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300 line-through" 
                    : "bg-white/5 border border-white/5 text-slate-300 hover:border-white/10 hover:bg-white/10"
                  }`}
                >
                  <span className="text-xs">{g.text}</span>
                  {g.done 
                    ? <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    : <div className="w-4 h-4 rounded-full border-2 border-slate-600 shrink-0" />
                  }
                </div>
              ))}
            </div>
          </div>

          {/* Upcoming KTU Exams */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider">Upcoming Exams</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-400">PBCST304 (OOP Java)</span>
                  <p className="text-xs text-slate-200">Continuous Evaluation 1</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-purple-400">July 15</span>
                  <span className="text-[10px] text-slate-400 block">In 4 Days</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-slate-400">PCCST303 (DSA structures)</span>
                  <p className="text-xs text-slate-200">End Semester Exam</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-blue-400">July 28</span>
                  <span className="text-[10px] text-slate-400 block">In 17 Days</span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

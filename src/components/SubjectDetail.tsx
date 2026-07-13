import React, { useState } from "react";
import { Subject, Module, Topic, PYQ } from "../types";
import { 
  ArrowLeft, 
  Sparkles, 
  BookOpen, 
  Play, 
  FileText, 
  BrainCircuit, 
  CheckCircle, 
  Bookmark, 
  ChevronRight, 
  Video, 
  HelpCircle,
  Clock,
  ExternalLink,
  Code
} from "lucide-react";

interface SubjectDetailProps {
  subject: Subject;
  onBack: () => void;
  onNavigate: (section: string, metadata?: any) => void;
}

export default function SubjectDetail({ subject, onBack, onNavigate }: SubjectDetailProps) {
  const [activeTab, setActiveTab] = useState<"map" | "notes" | "quiz" | "pyqs" | "labs">("map");
  const [selectedTopic, setSelectedTopic] = useState<Topic | null>(
    subject.modules[0]?.topics[0] || null
  );
  const [completedTopics, setCompletedTopic] = useState<string[]>(["dsa-m1-t1", "oop-m1-t1"]);
  const [bookmarkedTopics, setBookmarkedTopics] = useState<string[]>([]);
  const [quizScore, setXp] = useState<number | null>(null);

  // Mock quizzes for topics
  const sampleQuiz = {
    "dsa": [
      { id: 1, question: "What is the worst-case time complexity of Quick Sort?", options: ["O(n log n)", "O(n)", "O(n²)", "O(1)"], correct: 2 },
      { id: 2, question: "Which data structure is used to evaluate Postfix expressions?", options: ["Queue", "Tree", "Stack", "Graph"], correct: 2 }
    ],
    "oop": [
      { id: 1, question: "Which keyword is used to refer to immediate parent class methods?", options: ["this", "super", "extends", "parent"], correct: 1 }
    ]
  }[subject.id] || [
    { id: 1, question: "What does the 'K' in KTU stand for?", options: ["Kerala", "Kochi", "Kalam", "Kozhikode"], correct: 2 }
  ];

  const toggleTopicCompletion = (id: string) => {
    if (completedTopics.includes(id)) {
      setCompletedTopic(completedTopics.filter(t => t !== id));
    } else {
      setCompletedTopic([...completedTopics, id]);
    }
  };

  const toggleBookmark = (id: string) => {
    if (bookmarkedTopics.includes(id)) {
      setBookmarkedTopics(bookmarkedTopics.filter(t => t !== id));
    } else {
      setBookmarkedTopics([...bookmarkedTopics, id]);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Subject Header Navigation */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <button 
          onClick={onBack}
          className="flex items-center space-x-2 text-sm text-slate-400 hover:text-white transition group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition duration-150" />
          <span>Back to Subjects</span>
        </button>
        <span className="text-xs font-mono px-3 py-1 bg-white/5 rounded-xl border border-white/5 text-slate-400 backdrop-blur-md">
          KTU COURSE CODE: {subject.code}
        </span>
      </div>

      {/* Main Stats Block */}
      <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row justify-between gap-6 shadow-xl relative overflow-hidden">
        <div className="space-y-2">
          <h2 className="font-display font-black text-2xl md:text-3xl text-white">{subject.name}</h2>
          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span>{subject.credits} University Credits</span>
            <span className="text-slate-600">•</span>
            <span>Difficulty: <strong className="text-red-400">{subject.difficulty}</strong></span>
          </div>
        </div>

        <div className="flex flex-col justify-end text-left md:text-right space-y-2 min-w-[200px]">
          <div className="flex justify-between text-xs font-mono text-slate-400">
            <span>Syllabus Completion</span>
            <span>{subject.completionRate}%</span>
          </div>
          <div className="w-full bg-white/5 border border-white/5 h-2 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 h-full rounded-full" style={{ width: `${subject.completionRate}%` }}></div>
          </div>
        </div>
      </div>

      {/* Course Action Tabs */}
      <div className="flex items-center space-x-1 border-b border-white/5 overflow-x-auto whitespace-nowrap pb-px">
        <button
          onClick={() => setActiveTab("map")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "map" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Interactive Learning Map
        </button>

        <button
          onClick={() => setActiveTab("notes")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "notes" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Smart Notes
        </button>

        <button
          onClick={() => setActiveTab("quiz")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "quiz" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          Quick Quizzes
        </button>

        <button
          onClick={() => setActiveTab("pyqs")}
          className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
            activeTab === "pyqs" 
              ? "border-blue-500 text-blue-400 font-bold" 
              : "border-transparent text-slate-400 hover:text-slate-300"
          }`}
        >
          PYQs (Prev Questions)
        </button>

        {subject.labs && subject.labs.length > 0 && (
          <button
            onClick={() => setActiveTab("labs")}
            className={`px-5 py-3 text-sm font-medium border-b-2 transition ${
              activeTab === "labs" 
                ? "border-blue-500 text-blue-400 font-bold" 
                : "border-transparent text-slate-400 hover:text-slate-300"
            }`}
          >
            Laboratory Manuals
          </button>
        )}
      </div>

      {/* Grid Workspace */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Side: Interactive Portal depending on Active Tab */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* TAB 1: INTERACTIVE LEARNING MAP */}
          {activeTab === "map" && (
            <div className="space-y-6">
              <div className="p-4 bg-blue-950/20 border border-blue-900/30 rounded-xl text-xs text-blue-300">
                💡 <strong>Interactive Learning Map:</strong> Below is your connected syllabus roadmap. Each node points to a module. Click any topic node to open its revision notes, visual interactive simulation, coding exercises, or to quiz your concepts with AI Tutor in the side pane.
              </div>

              {/* Connected Roadmap View */}
              <div className="glass-card rounded-3xl p-6 relative">
                {/* SVG connection lines */}
                <div className="absolute inset-0 pointer-events-none">
                  <svg className="w-full h-full" style={{ minHeight: "350px" }}>
                    {/* Animated flow line */}
                    <path 
                      d="M 50,80 Q 200,40 350,120 T 650,180" 
                      fill="none" 
                      stroke="rgba(30, 64, 175, 0.4)" 
                      strokeWidth="4" 
                      strokeDasharray="8 6"
                    />
                  </svg>
                </div>

                <div className="space-y-8 relative z-10">
                  {subject.modules.map((mod, mIdx) => (
                    <div key={mod.number} className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="px-3 py-1 bg-white/5 border border-white/5 text-xs font-mono font-bold text-blue-400 rounded-lg backdrop-blur-md">
                          MODULE {mod.number}
                        </div>
                        <h4 className="font-display font-semibold text-sm text-slate-200">{mod.title}</h4>
                      </div>

                      {/* Topic nodes */}
                      <div className="flex flex-wrap gap-4 pl-4">
                        {mod.topics.map((topic) => {
                          const isSelected = selectedTopic?.id === topic.id;
                          const isCompleted = completedTopics.includes(topic.id);
                          return (
                            <div
                              key={topic.id}
                              onClick={() => setSelectedTopic(topic)}
                              className={`px-4 py-3 rounded-2xl border cursor-pointer select-none transition flex items-center space-x-3 duration-150 ${
                                isSelected 
                                  ? "bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20 scale-105" 
                                  : isCompleted 
                                  ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-300 hover:border-emerald-500/30" 
                                  : "bg-white/5 border-white/5 text-slate-300 hover:border-white/10 hover:bg-white/10"
                              }`}
                            >
                              <div className={`w-2.5 h-2.5 rounded-full ${
                                isCompleted ? "bg-emerald-500" : isSelected ? "bg-white" : "bg-slate-500"
                              }`} />
                              <span className="text-xs font-semibold font-display">{topic.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: SMART NOTES */}
          {activeTab === "notes" && (
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div className="flex justify-between items-center border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Smart Revision Notes</h3>
                  <p className="text-xs text-slate-500">Fully curated structured definitions, mnemonics, and examples.</p>
                </div>
                <button className="text-xs bg-white/5 hover:bg-white/10 transition px-3 py-1.5 rounded-xl border border-white/10 text-slate-300 flex items-center gap-1.5 backdrop-blur-md">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Download PDF revision</span>
                </button>
              </div>

              <div className="space-y-6">
                {subject.modules.map(mod => (
                  <div key={mod.number} className="space-y-4">
                    <h4 className="font-display font-bold text-sm text-blue-400 uppercase tracking-wider">Module {mod.number}: {mod.title}</h4>
                    <div className="space-y-4 pl-3 border-l-2 border-white/5">
                      {mod.topics.map(topic => (
                        <div key={topic.id} className="space-y-2">
                          <h5 className="font-semibold text-sm text-slate-200">{topic.name}</h5>
                          <p className="text-xs text-slate-400 leading-relaxed">{topic.readContent || "Detailed material covering standard definitions, algorithmic complexity criteria, and standard code references."}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: QUIZ PRACTICE */}
          {activeTab === "quiz" && (
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Syllabus Practice Quiz</h3>
                <p className="text-xs text-slate-500">Assess your conceptual logic. Earn +50 XP for perfect reviews.</p>
              </div>

              <div className="space-y-6">
                {sampleQuiz.map((q, idx) => (
                  <div key={q.id} className="bg-white/5 p-5 rounded-2xl border border-white/5 space-y-3">
                    <span className="text-xs font-mono font-bold text-purple-400">QUESTION {idx + 1}</span>
                    <h4 className="text-sm font-semibold text-white">{q.question}</h4>
                    <div className="grid sm:grid-cols-2 gap-3 pt-2">
                      {q.options.map((opt, oIdx) => (
                        <button
                          key={oIdx}
                          onClick={() => {
                            if (oIdx === q.correct) {
                              alert("Correct! +20 XP");
                            } else {
                              alert(`Oops! Correct answer is option: ${opt}`);
                            }
                          }}
                          className="p-3 bg-white/5 hover:bg-white/10 transition text-left text-xs rounded-xl border border-white/5 text-slate-300 backdrop-blur-md"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: PYQs LISTINGS */}
          {activeTab === "pyqs" && (
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-white/5 pb-4">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">KTU Previous Year Questions (PYQs)</h3>
                  <p className="text-xs text-slate-500">Solve repeated questions from past End Semester Exams.</p>
                </div>
                <button 
                  onClick={() => onNavigate("aitutor", { initialQuery: `Based on the KTU syllabus for ${subject.name}, what are the most highly predicted 9-mark and 3-mark questions for this upcoming exam?` })}
                  className="bg-purple-600 hover:bg-purple-500 transition text-white text-xs font-medium px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-lg shadow-purple-500/20 active:scale-95 duration-100"
                >
                  <BrainCircuit className="w-4 h-4" />
                  <span>Predict Exams Questions</span>
                </button>
              </div>

              <div className="space-y-4">
                {subject.pyqs && subject.pyqs.length > 0 ? (
                  subject.pyqs.map((pyq, idx) => (
                    <div key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-3 backdrop-blur-md">
                      <div className="flex justify-between items-start gap-2">
                        <span className="text-xs text-slate-400 font-mono">Module {pyq.moduleNumber} • {pyq.year}</span>
                        <div className="flex text-yellow-400 space-x-0.5">
                          {Array.from({ length: pyq.frequency }).map((_, i) => (
                            <span key={i}>★</span>
                          ))}
                        </div>
                      </div>
                      <h4 className="text-sm font-semibold text-slate-200">{pyq.question}</h4>
                      <div className="flex items-center justify-between text-xs pt-1">
                        <span className="text-slate-400">{pyq.marks} Marks Question</span>
                        <button 
                          onClick={() => {
                            if (pyq.solution) {
                              alert(`Solution Outline:\n\n${pyq.solution}`);
                            } else {
                              onNavigate("aitutor", { initialQuery: `Provide the ideal exam-winning solution for the KTU question: "${pyq.question}"` });
                            }
                          }}
                          className="text-xs text-blue-400 hover:underline"
                        >
                          View Solution Outline →
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-slate-500 text-sm">No recorded previous year questions for this course schema yet.</p>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: LAB EXPERIMENTS */}
          {activeTab === "labs" && (
            <div className="glass-card p-6 rounded-3xl space-y-6">
              <div>
                <h3 className="font-display font-bold text-lg text-white">Laboratory Program Modules</h3>
                <p className="text-xs text-slate-500">Click any experiment to review objectives, viva questions, and practice directly in the interactive playground.</p>
              </div>

              <div className="space-y-4">
                {subject.labs?.map((lab) => (
                  <div key={lab.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 backdrop-blur-md">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-cyan-400 tracking-wider font-mono">EXPERIMENT {lab.id} • {lab.difficulty}</span>
                      <h4 className="text-sm font-bold text-slate-200">{lab.title}</h4>
                      <p className="text-xs text-slate-400 max-w-md">{lab.objectives[0]}</p>
                    </div>

                    <button 
                      onClick={() => onNavigate("playground", { code: lab.code, language: lab.language, explanation: lab.visualExplanation, viva: lab.vivaQuestions })}
                      className="w-full sm:w-auto bg-white/5 hover:bg-white/10 transition border border-white/10 px-4 py-2 text-xs font-semibold rounded-xl text-slate-200 flex items-center justify-center gap-1.5"
                    >
                      <Code className="w-4 h-4 text-cyan-400" />
                      <span>Code & Practice</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Right Side Pane: Node Inspector & AI Tutor context actions */}
        <div className="space-y-6">
          
          {/* Node Inspector Card */}
          {selectedTopic ? (
            <div className="glass-card p-5 rounded-3xl space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-blue-400 uppercase tracking-wider font-mono">NODE INSPECTOR</span>
                <button 
                  onClick={() => toggleBookmark(selectedTopic.id)}
                  className="text-slate-400 hover:text-white transition"
                >
                  <Bookmark className={`w-4 h-4 ${bookmarkedTopics.includes(selectedTopic.id) ? "fill-blue-500 text-blue-500" : ""}`} />
                </button>
              </div>

              <div className="space-y-2">
                <h3 className="font-display font-extrabold text-xl text-white">{selectedTopic.name}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{selectedTopic.description}</p>
              </div>

              {/* Dynamic Action Buttons inside node */}
              <div className="space-y-2 pt-2">
                
                <button
                  onClick={() => toggleTopicCompletion(selectedTopic.id)}
                  className={`w-full py-3 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-2 ${
                    completedTopics.includes(selectedTopic.id)
                      ? "bg-emerald-950/30 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-950/50"
                      : "bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/10"
                  }`}
                >
                  <CheckCircle className="w-4 h-4" />
                  <span>{completedTopics.includes(selectedTopic.id) ? "Completed" : "Mark as Complete"}</span>
                </button>

                {selectedTopic.animationId && (
                  <button
                    onClick={() => onNavigate("visual", selectedTopic.animationId)}
                    className="w-full bg-white/5 hover:bg-white/10 border border-white/5 text-white py-3 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-2 backdrop-blur-md"
                  >
                    <Play className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400" />
                    <span>Run Dynamic Simulation</span>
                  </button>
                )}

                <button
                  onClick={() => onNavigate("aitutor", { 
                    initialQuery: `Explain the concept of ${selectedTopic.name} under the syllabus of ${subject.name}. Include simple real-life analogies, expected 3-mark short answers, and code blocks if appropriate.` 
                  })}
                  className="w-full bg-purple-900/25 hover:bg-purple-900/40 border border-purple-800/30 text-purple-200 py-3 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-2 backdrop-blur-md"
                >
                  <BrainCircuit className="w-4 h-4 text-purple-400" />
                  <span>Consult Personal AI Tutor</span>
                </button>

              </div>
            </div>
          ) : (
            <div className="glass-card p-6 rounded-3xl text-center text-slate-500 text-xs">
              Select any learning map node to inspect notes, load simulations, or generate custom tutor guidance.
            </div>
          )}

          {/* Quick Syllabus reference book links */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h4 className="font-display font-bold text-xs text-slate-400 uppercase tracking-wider">Reference Textbooks</h4>
            <div className="space-y-3">
              <div className="p-3 bg-white/5 rounded-2xl space-y-1 border border-white/5">
                <p className="text-xs text-slate-200 font-semibold">Fundamentals of Data Structures in C</p>
                <span className="text-[10px] text-slate-400 block">Ellis Horowitz & Sartaj Sahni (Universities Press)</span>
              </div>
              <div className="p-3 bg-white/5 rounded-2xl space-y-1 border border-white/5">
                <p className="text-xs text-slate-200 font-semibold">Introduction to Algorithms</p>
                <span className="text-[10px] text-slate-400 block">Thomas H. Cormen, Charles E. Leiserson (PHI)</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

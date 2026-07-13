import React, { useState } from "react";
import { 
  Sparkles, 
  CalendarDays, 
  Clock, 
  Layers, 
  CheckCircle, 
  ChevronRight, 
  RefreshCw,
  HelpCircle,
  Play
} from "lucide-react";
import { StudyPlanItem } from "../types";

export default function StudyPlanner() {
  const [examDate, setExamDate] = useState("2026-07-28");
  const [availableHours, setAvailableHours] = useState(4);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(["dsa"]);
  const [plan, setPlan] = useState<StudyPlanItem[]>([
    {
      day: 1,
      subject: "Data Structures and Algorithms",
      module: "Module 1: Stacks and Queues",
      tasks: [
        "Revise array representations of sparse polynomials",
        "Solve circular queue full / empty formulas",
        "Perform C implementation of postfix expressions"
      ],
      hours: 4
    },
    {
      day: 2,
      subject: "Object Oriented Programming (Java)",
      module: "Module 2: Inheritance & Polymorphism",
      tasks: [
        "Study Compile-time vs Runtime polymorphism",
        "Trace references binding in Dynamic Method Dispatch",
        "Write Java Shape/Circle overrides example"
      ],
      hours: 4
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  const toggleSubjectSelect = (subId: string) => {
    if (selectedSubjects.includes(subId)) {
      setSelectedSubjects(selectedSubjects.filter(id => id !== subId));
    } else {
      setSelectedSubjects([...selectedSubjects, subId]);
    }
  };

  const handleGeneratePlan = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/study-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          examDate,
          availableHours,
          subjects: selectedSubjects.map(s => {
            if (s === "dsa") return "Data Structures and Algorithms (PCCST303)";
            if (s === "oop") return "Object Oriented Programming Java (PBCST304)";
            if (s === "dbms") return "Database Management Systems (PCCST402)";
            return s;
          })
        })
      });

      const data = await response.json();
      if (data.plan && Array.isArray(data.plan)) {
        setPlan(data.plan);
      } else {
        alert("Received invalid schedule payload structure from AI Planner.");
      }
    } catch (error) {
      alert("Failed to communicate with AI Planner. Check your API configuration.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h2 className="font-display font-black text-3xl text-white">AI study Planner</h2>
        <p className="text-slate-400 text-sm">Input your upcoming KTU exam targets, map available daily hours, and generate custom revision schedules.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Controller Form */}
        <div className="glass-card p-6 rounded-3xl space-y-6 h-fit">
          <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>Plan Parameters</span>
          </h3>

          <div className="space-y-4">
            {/* Exam Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <CalendarDays className="w-3.5 h-3.5 text-blue-400" />
                <span>Target Exam Date</span>
              </label>
              <input 
                type="date" 
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full glass-input rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
              />
            </div>

            {/* Daily Hours */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                <span>Available Hours / Day</span>
              </label>
              <input 
                type="number" 
                value={availableHours}
                onChange={(e) => setAvailableHours(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full glass-input rounded-xl px-4 py-3 text-sm text-white focus:outline-none"
              />
            </div>

            {/* Subject Choices */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Layers className="w-3.5 h-3.5 text-blue-400" />
                <span>Include Subjects</span>
              </label>
              <div className="space-y-2">
                {[
                  { id: "dsa", name: "PCCST303: Data Structures" },
                  { id: "oop", name: "PBCST304: OOP Java" },
                  { id: "dbms", name: "PCCST402: DBMS Schema" }
                ].map((s) => {
                  const isChecked = selectedSubjects.includes(s.id);
                  return (
                    <div 
                      key={s.id}
                      onClick={() => toggleSubjectSelect(s.id)}
                      className={`p-3 border rounded-2xl flex items-center justify-between cursor-pointer select-none transition backdrop-blur-md ${
                        isChecked 
                          ? "bg-blue-500/10 border-blue-500/20 text-blue-300 font-semibold" 
                          : "bg-white/5 border border-white/5 text-slate-400 hover:border-white/10"
                      }`}
                    >
                      <span className="text-xs">{s.name}</span>
                      <input 
                        type="checkbox" 
                        checked={isChecked}
                        onChange={() => {}} // handled by div click
                        className="rounded border-slate-700 text-blue-500 focus:ring-blue-500/50 bg-slate-900 pointer-events-none"
                      />
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Submit */}
            <button 
              onClick={handleGeneratePlan}
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition flex items-center justify-center space-x-2 shadow-lg shadow-purple-500/20 active:scale-95 duration-100"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>AI is mapping chapters...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-white fill-white" />
                  <span>Generate Custom Schedule</span>
                </>
              )}
            </button>

          </div>
        </div>

        {/* Right Output Planner Schedule */}
        <div className="lg:col-span-2 space-y-4">
          <div className="glass-card rounded-3xl p-6 min-h-[420px] flex flex-col justify-between">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b border-white/5">
                <div>
                  <h3 className="font-display font-bold text-lg text-white">Target Action Plan</h3>
                  <p className="text-xs text-slate-500">Solve daily checklists. Tick items off as you finish them.</p>
                </div>
                <span className="text-xs font-mono px-2.5 py-1 bg-blue-500/10 border border-blue-500/10 rounded-lg text-blue-400 font-bold backdrop-blur-md">
                  {plan.length} DAYS ALLOCATED
                </span>
              </div>

              <div className="space-y-6">
                {plan.map((item) => (
                  <div key={item.day} className="p-4 bg-white/5 border border-white/5 rounded-2xl space-y-3 relative backdrop-blur-md">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                      <div className="flex items-center space-x-3">
                        <span className="px-2.5 py-1 bg-white/5 border border-white/5 text-xs font-mono font-bold text-blue-400 rounded-lg shrink-0">
                          DAY {item.day}
                        </span>
                        <h4 className="font-display font-bold text-sm text-slate-200">{item.subject}</h4>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest">{item.hours} Hours Targeted</span>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs text-purple-400 font-semibold">{item.module}</span>
                      <div className="space-y-2 pt-1 pl-3 border-l-2 border-white/10">
                        {item.tasks.map((task, idx) => (
                          <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-300">
                            <CheckCircle className="w-3.5 h-3.5 text-blue-500 mt-0.5 shrink-0" />
                            <span>{task}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/5 pt-4 text-[10px] text-slate-400 leading-normal font-mono">
              💡 <strong>KTU Revision Tip:</strong> Follow the Cormen textbook reference mappings for complex DSA modules. Focus heavily on circular queue full/empty operations inside exams.
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

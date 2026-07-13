import React from "react";
import { Semester } from "../types";
import { Layers, CheckCircle2, ChevronRight, AlertCircle, Award } from "lucide-react";

interface SemesterGridProps {
  semesterList: Semester[];
  onSelectSemester: (semNum: number) => void;
  selectedSemesterNum: number;
}

export default function SemesterGrid({ semesterList, onSelectSemester, selectedSemesterNum }: SemesterGridProps) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display font-black text-3xl text-white">Syllabus Horizon</h2>
        <p className="text-slate-400 text-sm">Select your active APJ Abdul Kalam Technological University (KTU) semester to map your customized path.</p>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {semesterList.map((sem) => {
          const isActive = sem.number === selectedSemesterNum;
          return (
            <div
              key={sem.number}
              onClick={() => onSelectSemester(sem.number)}
              className={`p-6 rounded-3xl cursor-pointer flex flex-col justify-between h-[210px] select-none group relative overflow-hidden backdrop-blur-xl ${
                isActive
                  ? "bg-white/10 border border-blue-500 shadow-xl shadow-blue-500/10"
                  : "glass-card-interactive border-white/5"
              }`}
            >
              {isActive && (
                <div className="absolute top-0 right-0 bg-blue-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  <span>Active</span>
                </div>
              )}

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-semibold text-slate-500 uppercase tracking-widest">
                    KTU SCHEME
                  </span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                    sem.difficulty === "Hard" 
                      ? "bg-red-500/10 text-red-400 border border-red-500/20"
                      : "bg-green-500/10 text-green-400 border border-green-500/20"
                  }`}>
                    {sem.difficulty}
                  </span>
                </div>

                <div>
                  <h3 className="font-display font-extrabold text-xl text-white">
                    Semester {sem.number}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    {sem.subjects.length > 0 ? `${sem.subjects.length} Core Course Subjects` : "General Syllabus Module"}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                {/* Stats Indicators */}
                <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span>Total Credits</span>
                  <span className="font-bold text-white">{sem.credits} Credits</span>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                    <span>Syllabus Completed</span>
                    <span>{sem.completionRate}%</span>
                  </div>
                  <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        sem.completionRate === 100 
                          ? "bg-emerald-500" 
                          : "bg-gradient-to-r from-blue-500 to-purple-500"
                      }`}
                      style={{ width: `${sem.completionRate}%` }}
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

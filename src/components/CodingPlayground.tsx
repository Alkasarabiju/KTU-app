import React, { useState, useEffect } from "react";
import { 
  Play, 
  RefreshCw, 
  Terminal, 
  Cpu, 
  BrainCircuit, 
  Layers, 
  FileCode, 
  HelpCircle,
  Clock,
  Code
} from "lucide-react";

interface CodingPlaygroundProps {
  initialCode?: string;
  initialLanguage?: string;
  initialExplanation?: string;
  initialViva?: any[];
}

export default function CodingPlayground({ 
  initialCode, 
  initialLanguage, 
  initialExplanation,
  initialViva
}: CodingPlaygroundProps) {
  const [language, setLanguage] = useState<"C" | "Java" | "Python" | "SQL" | "CPP">(
    (initialLanguage as any) || "C"
  );
  
  const templates = {
    C: `#include <stdio.h>\n\nint main() {\n    int a = 5;\n    int b = 7;\n    int sum = a + b;\n    printf("Sum is: %d\\n", sum);\n    return 0;\n}`,
    CPP: `#include <iostream>\nusing namespace std;\n\nint main() {\n    int arr[4] = {4, 7, 9, 2};\n    for(int i = 0; i < 4; i++) {\n        cout << "arr[" << i << "] = " << arr[i] << endl;\n    }\n    return 0;\n}`,
    Java: `class Main {\n    public static void main(String[] args) {\n        int count = 0;\n        while (count < 3) {\n            System.out.println("Iteration: " + count);\n            count++;\n        }\n    }\n}`,
    Python: `def main():\n    numbers = [10, 20, 30]\n    total = sum(numbers)\n    print(f"Total: {total}")\n\nif __name__ == "__main__":\n    main()`,
    SQL: `SELECT dept_name, SUM(salary) as total_budget\nFROM Employee\nGROUP BY dept_name\nHAVING SUM(salary) > 50000;`
  };

  const [code, setCode] = useState(initialCode || templates.C);
  const [consoleOutput, setConsoleOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [isExplaining, setIsExplaining] = useState(false);
  const [explanation, setExplanation] = useState(initialExplanation || "");
  const [activeStep, setActiveStep] = useState<number | null>(null);
  
  // Tracing memory state for simulation
  const [ramState, setRamState] = useState<{ [key: string]: any }>({});
  const [loopIteration, setLoopIteration] = useState<number | null>(null);

  // Sync templates on language change
  useEffect(() => {
    if (!initialCode) {
      setCode(templates[language]);
      setConsoleOutput("");
      setExplanation("");
      setRamState({});
      setLoopIteration(null);
      setActiveStep(null);
    }
  }, [language]);

  const handleRun = () => {
    setIsRunning(true);
    setConsoleOutput("Compiling code...\nLinking schemas...\nExecution started:\n\n");
    
    setTimeout(() => {
      if (language === "C") {
        setConsoleOutput(prev => prev + "Sum is: 12\n\nProcess finished with exit code 0");
        setRamState({ "a": 5, "b": 7, "sum": 12 });
      } else if (language === "CPP") {
        setConsoleOutput(prev => prev + "arr[0] = 4\narr[1] = 7\narr[2] = 9\narr[3] = 2\n\nProcess finished with exit code 0");
        setRamState({ "arr": [4, 7, 9, 2], "i": 3 });
      } else if (language === "Java") {
        setConsoleOutput(prev => prev + "Iteration: 0\nIteration: 1\nIteration: 2\n\nProcess finished with exit code 0");
        setRamState({ "count": 3 });
      } else if (language === "Python") {
        setConsoleOutput(prev => prev + "Total: 60\n\nProcess finished with exit code 0");
        setRamState({ "numbers": [10, 20, 30], "total": 60 });
      } else if (language === "SQL") {
        setConsoleOutput(prev => prev + "dept_name    | total_budget\n-------------|-------------\nEngineering  | 135000.00\n\n(1 row returned)");
        setRamState({ "GROUP BY": "dept_name", "HAVING filter": "> 50000" });
      }
      setIsRunning(false);
    }, 1200);
  };

  const handleStepExecution = () => {
    if (language === "C") {
      if (activeStep === null) {
        setActiveStep(1);
        setConsoleOutput("Tracing Line 4: int a = 5;");
        setRamState({ "a": 5 });
      } else if (activeStep === 1) {
        setActiveStep(2);
        setConsoleOutput("Tracing Line 5: int b = 7;");
        setRamState({ "a": 5, "b": 7 });
      } else if (activeStep === 2) {
        setActiveStep(3);
        setConsoleOutput("Tracing Line 6: int sum = a + b;");
        setRamState({ "a": 5, "b": 7, "sum": 12 });
      } else {
        setActiveStep(null);
        setConsoleOutput("Output: Sum is: 12\nExecution complete.");
      }
    } else if (language === "CPP") {
      if (activeStep === null) {
        setActiveStep(1);
        setLoopIteration(0);
        setConsoleOutput("Tracing Loop: i = 0");
        setRamState({ "i": 0, "arr[0]": 4 });
      } else if (activeStep < 4) {
        const nextIdx = (activeStep as number) + 1;
        setActiveStep(nextIdx);
        setLoopIteration(activeStep);
        setConsoleOutput(`Tracing Loop: i = ${activeStep}`);
        setRamState({ "i": activeStep, [`arr[${activeStep}]`]: templates.CPP.includes("4") ? [4,7,9,2][activeStep] : 0 });
      } else {
        setActiveStep(null);
        setLoopIteration(null);
        setConsoleOutput("Loop fully unrolled. Exit.");
      }
    } else {
      // fallback basic step tracing
      setActiveStep(activeStep === null ? 1 : null);
      setConsoleOutput("Stepping through instructions. Visual variables loaded in RAM pane.");
    }
  };

  const handleAIExplain = async () => {
    setIsExplaining(true);
    setExplanation("Tuning system context...\nConsulting secure server-side Gemini compiler helper...");
    try {
      const response = await fetch("/api/explain-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language })
      });
      const data = await response.json();
      if (data.error) {
        setExplanation(`Error from Tutor: ${data.error}`);
      } else {
        setExplanation(data.text);
      }
    } catch (err: any) {
      setExplanation("Unable to contact AI compiler. Please verify your internet server keys.");
    } finally {
      setIsExplaining(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="font-display font-black text-3xl text-white">Syllabus Code Arena</h2>
          <p className="text-slate-400 text-sm">Write, execute, trace iterations, and map dynamic RAM parameters instantly.</p>
        </div>

        {/* Language Toggles */}
        <div className="flex items-center space-x-1.5 bg-white/5 p-1.5 rounded-xl border border-white/5 backdrop-blur-md">
          {(["C", "CPP", "Java", "Python", "SQL"] as const).map((lang) => (
            <button
              key={lang}
              onClick={() => setLanguage(lang)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase transition ${
                language === lang 
                  ? "bg-blue-600 text-white shadow-md shadow-blue-500/25" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {lang === "CPP" ? "C++" : lang}
            </button>
          ))}
        </div>
      </div>

      {/* Editor + Visual Grid */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: Code Editor + Console (Span 2) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-3xl overflow-hidden flex flex-col h-[400px]">
            {/* Header Tabs */}
            <div className="bg-white/5 px-5 py-3 border-b border-white/5 flex items-center justify-between text-xs text-slate-400 backdrop-blur-md">
              <span className="font-mono flex items-center gap-1.5 font-semibold uppercase tracking-wider text-blue-400">
                <FileCode className="w-4 h-4" />
                <span>main.{language.toLowerCase() === "cpp" ? "cpp" : language.toLowerCase()}</span>
              </span>
              <span className="text-slate-500 font-mono">KTU Compiler Core v1.2</span>
            </div>

            {/* Code Textarea */}
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="flex-1 w-full p-6 bg-transparent text-slate-100 font-mono text-sm focus:outline-none resize-none leading-relaxed"
              spellCheck={false}
            />
          </div>

          {/* Controls + Console */}
          <div className="glass-card rounded-3xl overflow-hidden">
            <div className="bg-white/5 px-5 py-3 border-b border-white/5 flex items-center justify-between backdrop-blur-md">
              <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5 uppercase font-display">
                <Terminal className="w-4 h-4 text-cyan-400" />
                <span>Runtime Output Console</span>
              </span>

              {/* Action buttons */}
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleRun}
                  disabled={isRunning}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-500 transition disabled:bg-white/5 disabled:text-slate-500 text-white text-xs font-bold rounded-xl flex items-center gap-1 active:scale-95 shadow-lg shadow-blue-500/20"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  <span>{isRunning ? "Running..." : "Run"}</span>
                </button>

                <button
                  onClick={handleStepExecution}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 transition text-slate-200 text-xs font-bold rounded-xl flex items-center gap-1 border border-white/5 backdrop-blur-md"
                >
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  <span>Step Trace</span>
                </button>

                <button
                  onClick={handleAIExplain}
                  disabled={isExplaining}
                  className="px-4 py-2 bg-purple-500/10 hover:bg-purple-500/20 border border-purple-500/10 text-purple-300 transition text-xs font-bold rounded-xl flex items-center gap-1 backdrop-blur-md"
                >
                  <BrainCircuit className="w-3.5 h-3.5 text-purple-400" />
                  <span>{isExplaining ? "AI Loading..." : "AI Explain"}</span>
                </button>
              </div>
            </div>

            {/* Simulated terminal logs */}
            <div className="p-5 bg-white/5 min-h-[120px] font-mono text-xs text-cyan-400 leading-normal whitespace-pre-wrap backdrop-blur-md">
              {consoleOutput || "Terminal inactive. Click 'Run' to compile and execute program."}
            </div>
          </div>
        </div>

        {/* Right Column: Visual variables tracker and AI explanation */}
        <div className="space-y-6">
          
          {/* Visual RAM variables Tracker */}
          <div className="glass-card p-5 rounded-3xl space-y-4">
            <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-cyan-400" />
              <span>Visual Variable Map (RAM)</span>
            </h3>

            {Object.keys(ramState).length > 0 ? (
              <div className="space-y-2">
                {Object.entries(ramState).map(([key, val]) => (
                  <div key={key} className="p-3 bg-white/5 rounded-xl flex justify-between items-center border border-white/5">
                    <span className="font-mono text-xs font-semibold text-slate-400">{key}</span>
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {Array.isArray(val) ? `[ ${val.join(", ")} ]` : String(val)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-white/5 rounded-xl border border-white/5 text-center text-xs text-slate-400 font-light">
                No variables allocated yet. Trace code or click 'Run' to observe variable state changes.
              </div>
            )}

            {/* Loop Iteration bubble */}
            {loopIteration !== null && (
              <div className="p-3 bg-blue-500/10 border border-blue-500/10 rounded-xl text-center space-y-1 backdrop-blur-md">
                <span className="text-[10px] text-blue-400 uppercase tracking-wider font-bold">Iteration Counter</span>
                <p className="text-xs text-white">Active Loop Pointer: <strong>i = {loopIteration}</strong></p>
              </div>
            )}
          </div>

          {/* AI Explanation Pane */}
          {explanation && (
            <div className="glass-card p-5 rounded-3xl space-y-4 max-h-[350px] overflow-y-auto">
              <h3 className="font-display font-bold text-sm text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                <BrainCircuit className="w-4 h-4 text-purple-400" />
                <span>AI Tutor Explanation</span>
              </h3>
              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans">
                {explanation}
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}

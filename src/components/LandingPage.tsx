import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  BookOpen, 
  Cpu, 
  Code, 
  TrendingUp, 
  Video, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  MessageSquare,
  Bookmark
} from "lucide-react";

interface LandingPageProps {
  onStart: (guestMode: boolean) => void;
}

export default function LandingPage({ onStart }: LandingPageProps) {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [username, setUsername] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg("Please enter your name to proceed.");
      return;
    }
    // Store in localStorage for persistence
    localStorage.setItem("studentName", username.trim());
    onStart(false);
  };

  const features = [
    {
      icon: <BookOpen className="w-6 h-6 text-blue-500" />,
      title: "Smart Syllabus Mapping",
      desc: "Fully aligned with official KTU university modules and course codes."
    },
    {
      icon: <Cpu className="w-6 h-6 text-purple-500" />,
      title: "Personal AI Tutor",
      desc: "Instant answers with customizable modes (Professor, Friend, Malayalam, ELI5, Exam Focus)."
    },
    {
      icon: <Code className="w-6 h-6 text-cyan-500" />,
      title: "Interactive Coding Labs",
      desc: "Practice actual lab programs in Python, C, C++, and Java with real-time AI code explanation."
    },
    {
      icon: <Layers className="w-6 h-6 text-pink-500" />,
      title: "Visual Algorithms",
      desc: "Animations showing pointers moving, sorting transitions, and memory allocation in real-time."
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-green-500" />,
      title: "Smart Progress Tracking",
      desc: "Earn XP, achievements, maintain streaks, and visualize completion parameters per subject."
    },
    {
      icon: <Video className="w-6 h-6 text-amber-500" />,
      title: "Repeated PYQs Predictor",
      desc: "Module-wise previous year questions sorted by popularity and next exam question predictions."
    }
  ];

  return (
    <div className="min-h-screen bg-[#080914] text-white font-sans relative overflow-hidden">
      {/* Floating Neural Background Grid */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px]"></div>
      
      {/* Glow Effects */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-blue-600/10 rounded-full filter blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-[350px] h-[350px] bg-purple-600/10 rounded-full filter blur-[120px] pointer-events-none"></div>

      {/* Navigation Header */}
      <header className="relative z-10 px-6 py-5 max-w-7xl mx-auto flex items-center justify-between border-b border-white/5">
        <div className="flex items-center space-x-2">
          <div className="p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-xl shadow-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
            KTU Companion
          </span>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={() => onStart(true)}
            className="text-slate-300 hover:text-white transition font-medium text-sm px-4 py-2"
          >
            Guest Mode
          </button>
          <button 
            onClick={() => {
              setUsername("Alka"); // default name matching mockup
              setShowLoginModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-500 active:scale-95 transition text-white text-sm font-medium px-5 py-2.5 rounded-xl shadow-lg shadow-blue-500/20"
          >
            Student Login
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-20 pb-24 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full text-xs font-semibold text-blue-300 tracking-wide backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-blue-400" />
            <span>AI-POWERED KTU LEARNING PLATFORM</span>
          </div>

          <h1 className="font-display font-extrabold text-5xl md:text-7xl tracking-tight leading-[1.1] max-w-4xl mx-auto">
            Learn Smarter. <br/>
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 animate-pulse">
              Visualize Concepts.
            </span> <br/>
            Score Higher.
          </h1>

          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
            The ultimate personalized KTU learning companion. Interactive labs, dynamic algorithm visualizations, previous year questions analysis, and a syllabus-aware AI tutor.
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => {
                setUsername("Alka");
                setShowLoginModal(true);
              }}
              className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition px-8 py-4 rounded-xl text-base font-semibold shadow-lg shadow-purple-500/10 flex items-center justify-center space-x-2 active:scale-95 duration-150"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onStart(true)}
              className="w-full sm:w-auto bg-white/5 hover:bg-white/10 transition px-8 py-4 rounded-xl text-base font-semibold border border-white/10 backdrop-blur-md"
            >
              Explore Subjects
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-32">
        <div className="text-center space-y-4 mb-16">
          <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
            Engineered Specifically for KTU Students
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto">
            Say goodbye to dull syllabus PDFs. Interact with code, watch pointer actions live, and clear concepts instantly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="glass-card-interactive p-6 rounded-3xl space-y-4 group"
            >
              <div className="p-3 bg-white/5 border border-white/10 rounded-xl inline-block group-hover:scale-110 transition duration-200">
                {feat.icon}
              </div>
              <h3 className="font-display font-semibold text-lg text-white">
                {feat.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative z-10 border-y border-white/5 bg-white/1 py-24 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight leading-tight">
              Trusted by Rank Holders and KTU Scholars
            </h2>
            <p className="text-slate-300 font-light text-base leading-relaxed">
              "When I was studying Stacks and Pointers, reading notes didn't help. Seeing the animations and being able to write code with immediate AI feedback completely changed how I revised."
            </p>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-tr from-purple-600 to-blue-600 rounded-full flex items-center justify-center font-bold font-display text-white shadow-lg shadow-purple-500/20">
                A
              </div>
              <div>
                <h4 className="font-semibold text-white">Alka S.</h4>
                <p className="text-xs text-slate-400">S3 CSE, College of Engineering Trivandrum (CET)</p>
              </div>
            </div>
          </div>
          <div className="glass-card rounded-3xl p-8 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/5">
              <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider">Frequently Asked Questions</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <h4 className="font-medium text-sm text-blue-400">Is this aligned with the 2024 scheme?</h4>
                <p className="text-xs text-slate-300 font-light">Yes! Complete mapping for S3 up to S8 under official KTU schemes.</p>
              </div>
              <div className="space-y-1">
                <h4 className="font-medium text-sm text-blue-400">Can I run the code exercises?</h4>
                <p className="text-xs text-slate-300 font-light">Absolutely. Write code inside the playground, trigger compile tests, or let the AI tutor diagnose errors dynamically.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 py-12 max-w-7xl mx-auto px-6 text-center text-slate-500 text-sm border-t border-white/5">
        <p>© 2026 KTU Companion Learning Platform. Designed using Google Gemini.</p>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#05060d]/70 backdrop-blur-md">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-dark border border-white/10 w-full max-w-md p-6 rounded-3xl space-y-6 shadow-2xl backdrop-blur-3xl"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-display font-bold text-xl text-white">Student Workspace Login</h3>
                <p className="text-xs text-slate-400 mt-1">Enter your details to persist notes and streaks.</p>
              </div>
              <button 
                onClick={() => setShowLoginModal(false)}
                className="text-slate-400 hover:text-white transition"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Student Name</label>
                <input 
                  type="text" 
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setErrorMsg("");
                  }}
                  placeholder="e.g. Alka"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 placeholder-slate-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Target Semester</label>
                <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50">
                  <option value="S3">Semester 3 (S3)</option>
                  <option value="S4">Semester 4 (S4)</option>
                  <option value="S1">Semester 1 (S1)</option>
                  <option value="S2">Semester 2 (S2)</option>
                  <option value="S5">Semester 5 (S5)</option>
                  <option value="S6">Semester 6 (S6)</option>
                  <option value="S7">Semester 7 (S7)</option>
                  <option value="S8">Semester 8 (S8)</option>
                </select>
              </div>

              {errorMsg && <p className="text-xs text-red-400 font-medium">{errorMsg}</p>}

              <button 
                type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-medium text-sm py-3.5 rounded-xl transition duration-150 active:scale-95 shadow-lg shadow-blue-500/10"
              >
                Enter Platform
              </button>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}

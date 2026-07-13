import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy initialize Gemini client safely
let ai: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not defined. Please configure it in your Secrets panel.");
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

// ----------------------------------------------------
// API ENDPOINTS
// ----------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// AI Tutor syllabus-aware assistant
app.post("/api/tutor", async (req, res) => {
  try {
    const { subject, moduleName, topic, message, mode, history } = req.body;
    const client = getGeminiClient();

    // Map modes to custom teaching persona system instructions
    let instruction = `You are an interactive learning companion for engineering students studying at APJ Abdul Kalam Technological University (KTU) in Kerala, India.
Always make the concepts easy to understand, highly visual (feel free to draw clean ASCII representations or step-by-step traces for pointers/arrays/stacks), and aligned with KTU university exams.
Keep explanations structured, scannable, and engaging.

Current Student Focus:
- Subject: ${subject || "General Engineering / AI"}
- Module: ${moduleName || "General Topic"}
- Topic: ${topic || "Core Concept"}`;

    if (mode === "professor") {
      instruction += `\n\nPersona Mode [Professor Mode]: Explain like a rigorous KTU Senior Professor. Use accurate academic terminologies, formal definitions, derivations, reference textbook names (like Ellis Horowitz for DSA, Herbert Schildt for Java, Elmasri Navathe for DBMS), and standard 9-mark exam answer structures (pointing out expected parts, derivations, or block diagrams).`;
    } else if (mode === "friend") {
      instruction += `\n\nPersona Mode [Friend/Peer Mode]: Explain like a friendly classmate or senior study-buddy (e.g., 'Peer Tutor'). Use casual, encouraging, conversational language, extremely simple analogies, and practical tips on what actually comes in the internal exams. Use an occasional colloquial Kerala reference or common college terms if suitable, making learning fun.`;
    } else if (mode === "exam") {
      instruction += `\n\nPersona Mode [Exam Mode]: Act as an expert Exam Coach. Focus heavily on high-yield marks, repeated question patterns (e.g. 'Asked 6 times in ESE'), quick-revision bullet points, standard equations, marking scheme distributions, precise keywords needed to score full marks, and common silly mistakes to avoid.`;
    } else if (mode === "kid") {
      instruction += `\n\nPersona Mode [5-Year-Old Mode]: Explain like the user is a 5-year-old child (ELI5). Avoid all technical jargon initially. Use highly intuitive, sensory, everyday world analogies (e.g. representing stacks as a stack of biscuits or pointers as treasure hunt maps). Make it extremely simple and memorable.`;
    } else if (mode === "malayalam") {
      instruction += `\n\nPersona Mode [Malayalam/Manglish Mode]: Explain in standard classroom style commonly used by professors in Kerala (Manglish/Malayalam). Use a blend of simple Malayalam explanations for logical intuition while retaining original English terms for technical keywords (like Stack, Pointers, Inheritance, etc.). This makes complex ideas immediately clear.`;
    }

    // Prepare previous messages structure
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      });
    }

    // Append the current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: contents,
      config: {
        systemInstruction: instruction,
        temperature: 0.7
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("AI Tutor API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the AI Tutor service." });
  }
});

// AI Programming Lab Explain & Debug
app.post("/api/explain-code", async (req, res) => {
  try {
    const { code, language, error } = req.body;
    const client = getGeminiClient();

    let prompt = `Please explain the following ${language} code written for a KTU laboratory experiment:\n\n\`\`\`${language}\n${code}\n\`\`\``;
    if (error) {
      prompt += `\n\nI am encountering the following error/bug during compilation or execution:\n${error}\n\nPlease help me debug this, explain why the error occurred, and provide the corrected code.`;
    }

    const systemInstruction = `You are an expert compiler and coding assistant specialized in teaching university students.
Provide:
1. "Core Explanation": A high-level description of what the code achieves.
2. "Dynamic Memory / RAM Tracker": A textual ASCII-based diagram or step-by-step trace showing exactly what variables or pointers reside in memory (RAM), stack frame, or heap at different lines (e.g. tracking values like variables 'a', 'b', pointers, array indices, etc.).
3. "Step-by-Step Flow": Walkthrough of loops, conditional branches, or recursion tree.
4. "Debugging Tips": (If an error was provided) State the root cause clearly and show the corrected segment with explanation.`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.3
      }
    });

    res.json({ text: response.text });
  } catch (error: any) {
    console.error("Explain Code API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the Code Explanation service." });
  }
});

// AI Study Planner Generator
app.post("/api/study-planner", async (req, res) => {
  try {
    const { examDate, availableHours, subjects } = req.body;
    const client = getGeminiClient();

    const prompt = `Generate a highly structured day-by-day revision and study planner for my upcoming university examinations:
- Target Exam Date: ${examDate}
- Available Daily Hours: ${availableHours} hours
- Selected KTU Subjects to prepare: ${subjects ? subjects.join(", ") : "S3 Data Structures, Java OOP, DBMS"}

Please schedule preparation daily, distribute tasks across available hours, schedule module-wise revision, practice quizzes, lab programs practice, mock tests, and timely refreshing breaks.`;

    const systemInstruction = `You are a professional academic planner and scheduling expert for engineering students.
Generate a structured, actionable schedule formatted as a JSON array. 
Do NOT include markdown block markers (e.g. \`\`\`json) or extraneous text. Return ONLY raw valid JSON text.

The JSON response MUST strictly follow this schema:
[
  {
    "day": 1,
    "subject": "Subject Name",
    "module": "Module Name / Number",
    "tasks": ["Specific study task 1", "Practice task 2", "Review equation 3"],
    "hours": 3
  }
]`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
        temperature: 0.4
      }
    });

    res.json({ plan: JSON.parse(response.text.trim()) });
  } catch (error: any) {
    console.error("Study Planner API Error:", error);
    res.status(500).json({ error: error.message || "An error occurred with the Study Planner service." });
  }
});


// ----------------------------------------------------
// VITE OR STATIC FILE HANDLER
// ----------------------------------------------------

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[KTU Platform Server] Booted on port ${PORT}`);
  });
}

startServer();

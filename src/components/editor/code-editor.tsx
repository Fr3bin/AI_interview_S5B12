"use client";

import { useState, useEffect, useRef } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/ui/button";
import { Play, RotateCcw, Loader2, CheckCircle2, XCircle } from "lucide-react";
import { connectSocket, emitCodeChange, onCodeUpdate } from "@/lib/socket";

interface CodeEditorProps {
  interviewId: string;
  defaultLanguage?: string;
  defaultCode?: string;
  userId?: string;
}

const LANGUAGE_OPTIONS = [
  { value: "javascript", label: "JavaScript" },
  { value: "typescript", label: "TypeScript" },
  { value: "python", label: "Python" },
  { value: "java", label: "Java" },
  { value: "cpp", label: "C++" },
  { value: "go", label: "Go" },
  { value: "rust", label: "Rust" },
];

const DEFAULT_CODE: Record<string, string> = {
  javascript: `// Write your solution here\nfunction solution(input) {\n  // Your code here\n  return input;\n}\n\n// Test your solution\nconsole.log(solution("Hello World"));`,
  typescript: `// Write your solution here\nfunction solution(input: string): string {\n  // Your code here\n  return input;\n}\n\n// Test your solution\nconsole.log(solution("Hello World"));`,
  python: `# Write your solution here\ndef solution(input):\n    # Your code here\n    return input\n\n# Test your solution\nprint(solution("Hello World"))`,
  java: `public class Solution {\n    public static void main(String[] args) {\n        // Write your solution here\n        System.out.println("Hello World");\n    }\n}`,
  cpp: `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    cout << "Hello World" << endl;\n    return 0;\n}`,
  go: `package main\n\nimport "fmt"\n\nfunc main() {\n    // Write your solution here\n    fmt.Println("Hello World")\n}`,
  rust: `fn main() {\n    // Write your solution here\n    println!("Hello World");\n}`,
};

export function CodeEditor({
  interviewId,
  defaultLanguage = "javascript",
  defaultCode,
  userId,
}: CodeEditorProps) {
  const [language, setLanguage] = useState(defaultLanguage);
  const [code, setCode] = useState(defaultCode || DEFAULT_CODE[defaultLanguage]);
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [executionSuccess, setExecutionSuccess] = useState<boolean | null>(null);
  const [executionTime, setExecutionTime] = useState<number | null>(null);
  const isRemoteUpdate = useRef(false);

  useEffect(() => {
    if (userId && interviewId) {
      connectSocket(userId, interviewId);
      const cleanup = onCodeUpdate((data) => {
        isRemoteUpdate.current = true;
        setCode(data.code);
        if (data.language) {
          setLanguage(data.language);
        }
        setTimeout(() => { isRemoteUpdate.current = false; }, 50);
      });
      return () => {
        cleanup();
      };
    }
  }, [userId, interviewId]);

  const handleCodeChange = (value: string | undefined) => {
    const newCode = value || "";
    setCode(newCode);
    if (!isRemoteUpdate.current && interviewId) {
      emitCodeChange(interviewId, newCode, language);
    }
  };

  const handleLanguageChange = (newLang: string) => {
    setLanguage(newLang);
    setCode(DEFAULT_CODE[newLang] || "");
    setOutput("");
    setExecutionSuccess(null);
  };

  const runCode = async () => {
    setIsRunning(true);
    setOutput("");
    setExecutionSuccess(null);

    try {
      const res = await fetch("/api/code-execution", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language, interviewId }),
      });

      const data = await res.json();
      setOutput(data.output || data.error || "No output");
      setExecutionSuccess(data.success);
      setExecutionTime(data.executionTime);
    } catch {
      setOutput("Error: Failed to execute code. Please try again.");
      setExecutionSuccess(false);
    } finally {
      setIsRunning(false);
    }
  };

  const resetCode = () => {
    setCode(DEFAULT_CODE[language] || "");
    setOutput("");
    setExecutionSuccess(null);
    setExecutionTime(null);
  };

  return (
    <div className="flex flex-col h-full bg-sur-paper rounded-2xl border border-sur-border sur-card-elevated overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 border-b border-sur-border bg-sur-slate">
        <div className="flex items-center gap-3">
          <select
            value={language}
            onChange={(e) => handleLanguageChange(e.target.value)}
            className="text-sm border border-sur-border rounded-lg px-3 py-1.5 bg-sur-ink text-sur-cream focus:outline-none focus:ring-2 focus:ring-sur-copper"
          >
            {LANGUAGE_OPTIONS.map((lang) => (
              <option key={lang.value} value={lang.value}>
                {lang.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={resetCode}>
            <RotateCcw className="h-4 w-4 mr-1" />
            Reset
          </Button>
          <Button size="sm" onClick={runCode} disabled={isRunning}>
            {isRunning ? (
              <>
                <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                Running...
              </>
            ) : (
              <>
                <Play className="h-4 w-4 mr-1" />
                Run Code
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Monaco Editor */}
      <div className="flex-1 min-h-0">
        <Editor
          height="100%"
          language={language}
          value={code}
          onChange={handleCodeChange}
          theme="vs-dark"
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            padding: { top: 16 },
            lineNumbers: "on",
            renderWhitespace: "selection",
            tabSize: 2,
            wordWrap: "on",
            automaticLayout: true,
          }}
        />
      </div>

      {/* Output panel */}
      <div className="border-t border-sur-border">
        <div className="flex items-center justify-between px-4 py-2 bg-sur-slate border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-sur-cream/80">Output</span>
            {executionSuccess !== null && (
              <>
                {executionSuccess ? (
                  <CheckCircle2 className="h-4 w-4 text-green-500" />
                ) : (
                  <XCircle className="h-4 w-4 text-red-500" />
                )}
              </>
            )}
          </div>
          {executionTime !== null && (
            <span className="text-xs text-sur-mint">
              Execution time: {executionTime}ms
            </span>
          )}
        </div>
        <pre className="p-4 text-sm font-mono bg-sur-ink text-sur-mint h-32 overflow-auto">
          {output || "// Run your code to see output here"}
        </pre>
      </div>
    </div>
  );
}

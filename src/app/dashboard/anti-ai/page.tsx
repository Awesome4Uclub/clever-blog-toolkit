"use client";

import { useState } from "react";
import { Edit3, Copy, Check, RefreshCw, Wand2, UserCheck, AlertCircle, ShieldCheck, Search } from "lucide-react";

export default function AntiAIWriter() {
  const [content, setContent] = useState("");
  const [humanized, setHumanized] = useState("");
  const [removedPatterns, setRemovedPatterns] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const humanizeContent = async () => {
    if (!content) return;
    setLoading(true);
    setRemovedPatterns([]);

    try {
      const response = await fetch("/api/humanize-text", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      const data = await response.json();
      
      if (data.humanized) {
        setHumanized(data.humanized);
        setRemovedPatterns(data.removedPatterns || []);
      } else {
        console.error("No humanized text returned:", data);
        alert("변환에 실패했습니다. API 키 설정을 확인해 주세요.");
      }
    } catch (error) {
      console.error("Error humanizing content:", error);
      alert("서버 연결에 실패했습니다.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(humanized);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-8 max-w-screen-2xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Edit3 className="w-8 h-8 text-rose-400" />
          Anti-AI Writer
        </h1>
        <p className="text-slate-400 mt-2">AI가 작성한 글을 분석하여 기계적인 패턴을 제거하고 더 자연스러운 문체로 변환합니다.</p>
      </header>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Source Text */}
        <section className="flex flex-col space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              AI Generated Content
            </h2>
            <button 
              onClick={() => {
                setContent("");
                setHumanized("");
                setRemovedPatterns([]);
              }}
              className="text-[10px] font-bold text-slate-500 hover:text-white uppercase transition-colors"
            >
              Clear
            </button>
          </div>
          <textarea 
            placeholder="AI가 생성한 글을 여기에 붙여넣으세요..."
            className="w-full h-[600px] bg-white/5 border border-white/10 rounded-2xl py-6 px-6 focus:border-rose-500 outline-none transition-colors resize-none leading-relaxed"
            value={content}
            onChange={(e) => setContent(e.target.value)}
          />
          <button 
            onClick={humanizeContent}
            disabled={!content || loading}
            className="btn-primary bg-linear-to-r from-rose-500 to-orange-500 w-full py-4 flex items-center justify-center gap-2 text-lg disabled:opacity-50 shadow-rose-500/20"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {loading ? "휴머나이징 중..." : "AI 티 제거하기"}
          </button>
        </section>

        {/* Results Column */}
        <section className="flex flex-col space-y-6">
          {/* Humanized Result */}
          <div className="flex flex-col space-y-4">
            <div className="flex items-center justify-between px-2">
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <UserCheck className="w-4 h-4" />
                Humanized Result
              </h2>
              {humanized && (
                <button 
                  onClick={copyToClipboard}
                  className="flex items-center gap-1.5 text-[10px] font-bold text-cyan-400 uppercase tracking-widest hover:text-cyan-300 transition-colors"
                >
                  {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copied ? "Copied" : "Copy Result"}
                </button>
              )}
            </div>
            <div className="h-[400px] bg-white/5 border border-white/10 rounded-2xl py-6 px-6 relative overflow-y-auto">
              {loading ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                  <div className="w-12 h-12 rounded-full border-2 border-rose-500/20 border-t-rose-500 animate-spin" />
                  <p className="text-slate-500 text-sm animate-pulse">문장 패턴 분석 및 변환 중...</p>
                </div>
              ) : humanized ? (
                <div className="prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed animate-in fade-in duration-700 text-slate-300">
                  {humanized}
                </div>
              ) : (
                <div className="h-full flex flex-col items-center justify-center p-10 text-center text-slate-600">
                  <Edit3 className="w-12 h-12 mb-4 opacity-10" />
                  <p className="text-sm">변환된 결과가 여기에 표시됩니다.</p>
                </div>
              )}
            </div>
          </div>

          {/* Analysis Card */}
          <div className={`space-y-4 transition-all duration-700 ${humanized ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
            <div className="flex items-center gap-2 px-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">분석된 AI 패턴 (제거됨)</h2>
            </div>
            <div className="glass border-emerald-500/20 p-6 rounded-2xl space-y-3">
              {removedPatterns.length > 0 ? (
                removedPatterns.map((pattern, i) => (
                  <div key={i} className="flex items-start gap-3 animate-in slide-in-from-left-2 delay-100">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50 flex-shrink-0" />
                    <p className="text-sm text-slate-300 leading-relaxed">{pattern}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-slate-500 italic">특별한 AI 패턴이 식별되지 않았지만, 전체적인 문체를 더 자연스럽게 개선했습니다.</p>
              )}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { Edit3, ArrowLeft, Copy, Check, RefreshCw, Wand2, UserCheck, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function AntiAIWriter() {
  const [content, setContent] = useState("");
  const [humanized, setHumanized] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const humanizeContent = () => {
    if (!content) return;
    setLoading(true);

    // AI 패턴 변환 규칙 시뮬레이션
    setTimeout(() => {
      let text = content;
      
      // 1. 형식적 표현 변환
      text = text.replace(/Firstly,/gi, "우선,")
                 .replace(/Secondly,/gi, "또 하나 중요한 점은")
                 .replace(/In conclusion,/gi, "마지막으로")
                 .replace(/Moreover,/gi, "그리고")
                 .replace(/Consequently,/gi, "그래서");

      // 2. 구어체 및 감정 표현 추가 (시뮬레이션)
      const sentences = text.split('.');
      const enhancedSentences = sentences.map(s => {
        if (s.trim().length === 0) return "";
        
        // 랜덤하게 문장 끝에 추임새나 구어체 어미 추가 (한국어 기준)
        const random = Math.random();
        let processed = s.trim();
        
        if (random > 0.8) {
          processed = processed.replace(/입니다$/, "인 것 같아요");
        } else if (random > 0.6) {
          processed = "사실, " + processed;
        }
        
        return processed + ".";
      });

      setHumanized(enhancedSentences.join(" \n\n"));
      setLoading(false);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(humanized);
    setCopied(true);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <nav className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Edit3 className="w-5 h-5 text-rose-400" />
            Anti-AI Writer
          </h1>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-10 grid lg:grid-cols-2 gap-8">
        {/* Source Text */}
        <section className="flex flex-col space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              AI Generated Content
            </h2>
            <button 
              onClick={() => setContent("")}
              className="text-[10px] font-bold text-slate-500 hover:text-white uppercase transition-colors"
            >
              Clear
            </button>
          </div>
          <textarea 
            placeholder="AI가 생성한 글을 여기에 붙여넣으세요..."
            className="w-full flex-1 min-h-[500px] bg-white/5 border border-white/10 rounded-2xl py-6 px-6 focus:border-rose-500 outline-none transition-colors resize-none leading-relaxed"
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

        {/* Humanized Result */}
        <section className="flex flex-col space-y-4">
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
          <div className="flex-1 min-h-[500px] bg-white/5 border border-white/10 rounded-2xl py-6 px-6 relative overflow-y-auto">
            {loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center space-y-4">
                <div className="w-12 h-12 rounded-full border-2 border-rose-500/20 border-t-rose-500 animate-spin" />
                <p className="text-slate-500 text-sm animate-pulse">문장 패턴 분석 및 변환 중...</p>
              </div>
            ) : humanized ? (
              <div className="prose prose-invert max-w-none whitespace-pre-wrap leading-relaxed animate-in fade-in duration-700">
                {humanized}
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center p-10 text-center text-slate-600">
                <Edit3 className="w-12 h-12 mb-4 opacity-10" />
                <p className="text-sm">변환된 결과가 여기에 표시됩니다.</p>
              </div>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

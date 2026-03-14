"use client";

import { useState } from "react";
import { Sparkles, Copy, Check, ArrowLeft, RefreshCw, Wand2, Type } from "lucide-react";
import Link from "next/link";

export default function TitleGenerator() {
  const [primaryKeyword, setPrimaryKeyword] = useState("");
  const [secondaryKeyword, setSecondaryKeyword] = useState("");
  const [count, setCount] = useState(5);
  const [tone, setTone] = useState("Professional");
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const generateTitles = async () => {
    if (!primaryKeyword) return;
    setLoading(true);
    
    // In a real app, this would call a Supabase Edge Function
    // For now, let's simulate the generation with logic
    setTimeout(() => {
      const patterns = [
        `${primaryKeyword} 하는 방법 7가지 (2026 최신)`,
        `${primaryKeyword} 완벽 가이드 : ${secondaryKeyword} 포함`,
        `${primaryKeyword} TOP 10 : ${tone} 스타일의 실전 팁`,
        `${primaryKeyword} 초보자 가이드 : ${secondaryKeyword} 시작하기`,
        `${primaryKeyword}로 월 100만원 만드는 전략 (${secondaryKeyword})`,
        `왜 ${primaryKeyword}가 중요한가? (${secondaryKeyword}의 비밀)`,
        `${primaryKeyword} 실패 없는 5가지 단계`,
        `${tone}하게 배우는 ${primaryKeyword} 입문서`,
      ];
      
      const shuffled = patterns.sort(() => 0.5 - Math.random());
      setResults(shuffled.slice(0, count));
      setLoading(false);
    }, 1500);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <nav className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            SEO 제목 생성기
          </h1>
        </div>
      </nav>

      <main className="flex-1 max-w-4xl mx-auto w-full p-6 md:p-10 grid md:grid-cols-[1fr_1.5fr] gap-10">
        {/* Inputs */}
        <section className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-400">Primary Keyword (필수)</label>
            <div className="relative">
              <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="예: AI 부업, 블로그 수익화"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-cyan-500 outline-none transition-colors"
                value={primaryKeyword}
                onChange={(e) => setPrimaryKeyword(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-400">Secondary Keyword (선택)</label>
            <input 
              type="text" 
              placeholder="예: 돈 버는 방법, ChatGPT"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-colors"
              value={secondaryKeyword}
              onChange={(e) => setSecondaryKeyword(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400">Count</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-colors appearance-none"
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              >
                {[3, 5, 8, 10].map(n => <option key={n} value={n}>{n}개</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400">Tone</label>
              <select 
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 focus:border-cyan-500 outline-none transition-colors appearance-none"
                value={tone}
                onChange={(e) => setTone(e.target.value)}
              >
                {["Professional", "Casual", "Urgent", "Clickbait"].map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
          </div>

          <button 
            onClick={generateTitles}
            disabled={!primaryKeyword || loading}
            className="btn-primary w-full py-4 flex items-center justify-center gap-2 text-lg disabled:opacity-50"
          >
            {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {loading ? "생성 중..." : "AI 제목 생성하기"}
          </button>
        </section>

        {/* Results */}
        <section>
          {results.length > 0 ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-center justify-between mb-2 px-2">
                <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest">Recommended Titles</h2>
                <span className="text-[10px] text-cyan-400 px-2 py-0.5 rounded-full bg-cyan-400/10">SEO Optimized</span>
              </div>
              {results.map((title, index) => (
                <div key={index} className="glass p-5 rounded-xl border-white/10 flex items-center justify-between gap-4 card-hover">
                  <p className="font-medium leading-relaxed">{title}</p>
                  <button 
                    onClick={() => copyToClipboard(title, index)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors flex-shrink-0"
                  >
                    {copiedIndex === index ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-slate-400" />}
                  </button>
                </div>
              ))}
            </div>
          ) : (
            <div className="h-full min-h-[400px] glass rounded-2xl border-white/10 flex flex-col items-center justify-center p-10 text-center">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-6">
                <Sparkles className="w-8 h-8 text-slate-700" />
              </div>
              <h3 className="text-xl font-bold mb-2">결과가 여기에 표시됩니다</h3>
              <p className="text-slate-500 text-sm max-w-[240px]">
                키워드를 입력하고 생성 버튼을 누르면 인공지능이 클릭률 높은 제목을 추천해 드립니다.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

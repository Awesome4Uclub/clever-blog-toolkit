"use client";

import { useState, useEffect } from "react";
import { BarChart3, CheckCircle2, AlertCircle, Search, Wand2, RefreshCw, Check, X } from "lucide-react";
import { useSearchParams } from "next/navigation";

interface Metric {
  name: string;
  status: "good" | "warning" | "error";
  message: string;
}

export default function SEOAnalyzer() {
  const searchParams = useSearchParams();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");

  useEffect(() => {
    const kw = searchParams.get("keyword");
    if (kw) {
      setKeyword(kw);
    }
  }, [searchParams]);
  const [score, setScore] = useState(0);
  const [metrics, setMetrics] = useState<Metric[]>([]);
  
  // Optimization states
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizedData, setOptimizedData] = useState<{ title: string; content: string } | null>(null);

  useEffect(() => {
    analyzeSEO();
  }, [title, content, keyword]);

  const analyzeSEO = () => {
    let newScore = 0;
    const newMetrics: Metric[] = [];

    if (!keyword) {
      setScore(0);
      setMetrics([]);
      return;
    }

    // Metric 1: Title Optimization
    if (title.includes(keyword)) {
      newScore += 20;
      newMetrics.push({ name: "Title Optimization", status: "good", message: "Keyword found in title." });
    } else {
      newMetrics.push({ name: "Title Optimization", status: "error", message: "Include the target keyword in your title." });
    }

    // Metric 2: Keyword Density
    const contentLower = content.toLowerCase();
    const keywordLower = keyword.toLowerCase();
    const matches = contentLower.split(keywordLower).length - 1;
    const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
    const density = wordCount > 0 ? (matches / wordCount) * 100 : 0;

    if (density >= 1 && density <= 4) {
      newScore += 20;
      newMetrics.push({ name: "Keyword Density", status: "good", message: `Keyword density is perfect (${density.toFixed(1)}%).` });
    } else if (density > 4) {
      newScore += 10;
      newMetrics.push({ name: "Keyword Density", status: "warning", message: "Keyword stuffing detected. Use it more naturally." });
    } else {
      newMetrics.push({ name: "Keyword Density", status: "error", message: "Add your keyword more frequently (Aim for 1-2%)." });
    }

    // Metric 3: Heading Structure
    const h2Count = (content.match(/^##\s+.+$/gm) || []).length;
    if (h2Count >= 3) {
      newScore += 20;
      newMetrics.push({ name: "Heading Structure", status: "good", message: "Excellent use of H2 subheadings." });
    } else if (h2Count >= 2) {
      newScore += 15;
      newMetrics.push({ name: "Heading Structure", status: "good", message: "Good use of H2 subheadings." });
    } else {
      newMetrics.push({ name: "Heading Structure", status: "warning", message: "Add at least 2-3 subheadings (##) for better structure." });
    }

    // Metric 4: Content Length
    if (wordCount >= 600) {
      newScore += 20;
      newMetrics.push({ name: "Content Length", status: "good", message: `Great length (${wordCount} words).` });
    } else if (wordCount >= 300) {
      newScore += 15;
      newMetrics.push({ name: "Content Length", status: "warning", message: "Content is a bit short. Aim for 600+ words." });
    } else {
      newMetrics.push({ name: "Content Length", status: "error", message: "Content is too short for SEO." });
    }

    // Metric 5: First Paragraph Placement
    const firstParagraph = content.split('\n')[0] || "";
    if (firstParagraph.toLowerCase().includes(keywordLower)) {
      newScore += 20;
      newMetrics.push({ name: "Keyword Placement", status: "good", message: "Keyword found in the first paragraph." });
    } else {
      newMetrics.push({ name: "Keyword Placement", status: "warning", message: "Try to include your keyword in the first paragraph." });
    }

    setScore(newScore);
    setMetrics(newMetrics);
  };

  const handleOptimize = async () => {
    if (!keyword) {
      alert("먼저 타겟 키워드를 입력해 주세요.");
      return;
    }
    
    setIsOptimizing(true);
    try {
      const response = await fetch("/api/optimize-seo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ keyword, title, content }),
      });

      const data = await response.json();
      if (data.optimizedTitle && data.optimizedContent) {
        setOptimizedData({
          title: data.optimizedTitle,
          content: data.optimizedContent
        });
      } else {
        alert("최적화 결과를 가져오지 못했습니다.");
      }
    } catch (error) {
      console.error("Optimization failed:", error);
      alert("최적화 중 오류가 발생했습니다.");
    } finally {
      setIsOptimizing(false);
    }
  };

  const applyOptimization = () => {
    if (optimizedData) {
      setTitle(optimizedData.title);
      setContent(optimizedData.content);
      setOptimizedData(null);
    }
  };

  return (
    <div className="p-8 max-w-screen-2xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <BarChart3 className="w-8 h-8 text-indigo-400" />
            영악한 블로그 분석기
          </h1>
          <p className="text-slate-400 mt-2">작성 중인 글의 SEO 상태를 실시간으로 분석하여 고득점을 노려보세요.</p>
        </div>
        
        {score > 0 && score <= 50 && !optimizedData && (
          <button 
            onClick={handleOptimize}
            disabled={isOptimizing}
            className="btn-primary flex items-center gap-2 py-3 px-6 shadow-cyan-500/10 animate-in zoom-in-95"
          >
            {isOptimizing ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Wand2 className="w-5 h-5" />}
            {isOptimizing ? "최적화 중..." : "AI로 SEO 최적화하기 (85점+)"}
          </button>
        )}
      </header>

      {optimizedData && (
        <div className="mb-8 glass border-cyan-500/30 p-6 rounded-2xl animate-in fade-in slide-in-from-top-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-cyan-400">
              <Wand2 className="w-5 h-5" />
              <h2 className="font-bold">AI 최적화 제안</h2>
            </div>
            <div className="flex gap-2">
              <button 
                onClick={() => setOptimizedData(null)}
                className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-semibold transition-colors flex items-center gap-2"
              >
                <X className="w-4 h-4" /> 취소
              </button>
              <button 
                onClick={applyOptimization}
                className="btn-primary px-4 py-2 text-sm flex items-center gap-2"
              >
                <Check className="w-4 h-4" /> 적용하기
              </button>
            </div>
          </div>
          <div className="space-y-4">
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Proposed Title</p>
              <p className="text-lg font-bold text-white leading-tight">{optimizedData.title}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Optimized Content Preview</p>
              <div className="max-h-[200px] overflow-y-auto text-sm text-slate-400 bg-black/20 p-4 rounded-xl border border-white/5 italic">
                {optimizedData.content}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10">
        {/* Editor */}
        <section className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-400">Target Keyword</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input 
                type="text" 
                placeholder="분석할 키워드를 입력하세요"
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 focus:border-indigo-500 outline-none transition-colors"
                value={keyword}
                onChange={(e) => setKeyword(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-400">Blog Title</label>
            <input 
              type="text" 
              placeholder="블로그 제목을 입력하세요"
              className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 text-xl font-bold focus:border-indigo-500 outline-none transition-colors"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="space-y-2 flex-1 flex flex-col">
            <label className="text-sm font-semibold text-slate-400">Content</label>
            <textarea 
              placeholder="블로그 내용을 작성하거나 붙여넣으세요..."
              className="w-full flex-1 min-h-[500px] bg-white/5 border border-white/10 rounded-2xl py-6 px-6 focus:border-indigo-500 outline-none transition-colors resize-none leading-relaxed"
              value={content}
              onChange={(e) => setContent(e.target.value)}
            />
          </div>
        </section>

        {/* Analysis Results */}
        <aside className="space-y-8">
          <div className="glass p-8 rounded-3xl border-white/10 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <BarChart3 className="w-20 h-20" />
            </div>
            <h2 className="text-lg font-bold mb-6">SEO Score</h2>
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-white/5"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={440}
                  strokeDashoffset={440 - (440 * score) / 100}
                  strokeLinecap="round"
                  className={`transition-all duration-1000 ${
                    score > 70 ? "text-green-500" : score > 40 ? "text-yellow-500" : "text-rose-500"
                  }`}
                />
              </svg>
              <div className="absolute text-5xl font-black">{score}</div>
            </div>
            <p className="mt-6 text-slate-400 text-sm">
              {score === 100 ? "완벽한 SEO 최적화입니다!" : score > 80 ? "매우 훌륭한 SEO 점수입니다." : "개선이 필요해 보입니다."}
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-2">Analysis Breakdown</h3>
            <div className="space-y-3">
              {metrics.length > 0 ? metrics.map((m, i) => (
                <div key={i} className="glass p-4 rounded-2xl border-white/10 flex items-start gap-4">
                  <div className="mt-1">
                    {m.status === "good" ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : 
                     m.status === "warning" ? <AlertCircle className="w-5 h-5 text-yellow-500" /> : 
                     <AlertCircle className="w-5 h-5 text-rose-500" />}
                  </div>
                  <div>
                    <h4 className="font-bold text-sm">{m.name}</h4>
                    <p className="text-xs text-slate-500 mt-1">{m.message}</p>
                  </div>
                </div>
              )) : (
                <div className="p-8 text-center text-slate-500 text-sm">
                  키워드를 입력하면 실시간 분석이 시작됩니다.
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}

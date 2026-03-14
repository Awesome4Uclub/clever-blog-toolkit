"use client";

import { useState, useEffect } from "react";
import { BarChart3, ArrowLeft, CheckCircle2, AlertCircle, Info, FileText, Search } from "lucide-react";
import Link from "next/link";

interface Metric {
  name: string;
  status: "good" | "warning" | "error";
  message: string;
}

export default function SEOAnalyzer() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [keyword, setKeyword] = useState("");
  const [score, setScore] = useState(0);
  const [metrics, setMetrics] = useState<Metric[]>([]);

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
    const density = content.length > 0 ? (matches / content.split(" ").length) * 100 : 0;

    if (density >= 1 && density <= 3) {
      newScore += 20;
      newMetrics.push({ name: "Keyword Density", status: "good", message: `Keyword density is perfect (${density.toFixed(1)}%).` });
    } else if (density > 3) {
      newScore += 10;
      newMetrics.push({ name: "Keyword Density", status: "warning", message: "Keyword stuffing detected. Use it more naturally." });
    } else {
      newMetrics.push({ name: "Keyword Density", status: "error", message: "Add your keyword more frequently (Aim for 1-2%)." });
    }

    // Metric 3: Heading Structure
    const h2Count = (content.match(/#{2}/g) || []).length;
    if (h2Count >= 2) {
      newScore += 20;
      newMetrics.push({ name: "Heading Structure", status: "good", message: "Good use of H2 subheadings." });
    } else {
      newMetrics.push({ name: "Heading Structure", status: "warning", message: "Add at least 2 subheadings (H2) for better structure." });
    }

    // Metric 4: Content Length
    const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
    if (wordCount >= 500) {
      newScore += 20;
      newMetrics.push({ name: "Content Length", status: "good", message: `Great length (${wordCount} words).` });
    } else if (wordCount >= 200) {
      newScore += 10;
      newMetrics.push({ name: "Content Length", status: "warning", message: "Content is a bit short. Aim for 500+ words." });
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

  return (
    <div className="min-h-screen bg-dark-bg flex flex-col">
      <nav className="p-6 border-b border-white/5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/dashboard" className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-400" />
          </Link>
          <h1 className="text-xl font-bold flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-indigo-400" />
            블로그 SEO 분석기
          </h1>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full p-6 md:p-10 grid lg:grid-cols-[1.5fr_1fr] gap-10">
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
              {score === 100 ? "완벽한 SEO 최적화입니다!" : "아직 개선의 여지가 있습니다."}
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
      </main>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus, Search, Calendar, RefreshCw, BarChart3, Sparkles, Activity, Tag, HelpCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Keyword {
  rank: number;
  keyword: string;
  target: string;
  change: "up" | "down" | "stable";
  volume: "High" | "Medium" | "Low";
  searchVolume?: string;
  relatedKeywords?: string[];
}

export default function TrendingKeywords() {
  const [date, setDate] = useState("");
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [loading, setLoading] = useState(true);
  const [hoveredKeyword, setHoveredKeyword] = useState<number | null>(null);
  const [category, setCategory] = useState("all");
  const [source, setSource] = useState<"naver" | "google">("naver");
  const router = useRouter();

  const categories = [
    { id: "all", label: "종합" },
    { id: "business", label: "경제" },
    { id: "technology", label: "기술" },
    { id: "entertainment", label: "연예" },
    { id: "sports", label: "스포츠" },
    { id: "science", label: "과학" },
    { id: "health", label: "건강" },
  ];

  const fetchTrendingKeywords = async (targetCategory: string = category, targetSource: "naver" | "google" = source) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/trending-keywords?category=${targetCategory}&source=${targetSource}`);
      const data = await response.json();
      setKeywords(data.keywords);
      setDate(data.date);
    } catch (error) {
      console.error("Error fetching trending keywords:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTrendingKeywords("all", "naver");
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    if (newCategory === category) return;
    setCategory(newCategory);
    fetchTrendingKeywords(newCategory, source);
  };

  const handleSourceChange = (newSource: "naver" | "google") => {
    if (newSource === source) return;
    setSource(newSource);
    fetchTrendingKeywords(category, newSource);
  };

  const handleUseKeyword = (keyword: string) => {
    // Redirect to SEO Analyzer with the keyword pre-filled
    const params = new URLSearchParams({ keyword });
    router.push(`/dashboard/seo-analyzer?${params.toString()}`);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-400" />
            트렌드 키워드
          </h1>
          <p className="text-slate-400 mt-2">오늘 가장 뜨거운 이슈와 키워드를 실시간으로 확인하세요.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          {/* Source Switcher */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl overflow-hidden">
            <button 
              onClick={() => handleSourceChange("naver")}
              className={`px-4 py-2 text-xs font-bold transition-all rounded-lg ${
                source === "naver" 
                ? "bg-emerald-500 text-white shadow-lg shadow-emerald-500/20" 
                : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Naver
            </button>
            <button 
              onClick={() => handleSourceChange("google")}
              className={`px-4 py-2 text-xs font-bold transition-all rounded-lg ${
                source === "google" 
                ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20" 
                : "text-slate-500 hover:text-slate-300"
              }`}
            >
              Google
            </button>
          </div>

          {/* Category Tabs */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl overflow-x-auto max-w-[calc(100vw-500px)]">
            {categories.map((cat) => (
              <button 
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`px-4 py-2 text-xs font-bold transition-all rounded-lg whitespace-nowrap ${
                  category === cat.id 
                  ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20" 
                  : "text-slate-500 hover:text-slate-300"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="glass px-4 py-2 rounded-xl flex items-center gap-2 border-white/5">
            <Calendar className="w-4 h-4 text-slate-500" />
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{date || "Loading..."}</span>
          </div>
          <button 
            onClick={() => fetchTrendingKeywords()}
            disabled={loading}
            className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors disabled:opacity-50"
          >
            <RefreshCw className={`w-5 h-5 text-slate-400 ${loading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </header>

      {loading ? (
        <div className="h-[600px] flex flex-col items-center justify-center space-y-4">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-amber-500 to-orange-600 animate-pulse flex items-center justify-center">
            <TrendingUp className="w-8 h-8 text-white animate-bounce" />
          </div>
          <p className="text-slate-500 font-medium animate-pulse text-lg">실시간 트렌드 분석 중...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <div className="hidden md:grid grid-cols-12 gap-4 px-8 py-4 text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
            <div className="col-span-1">Rank</div>
            <div className="col-span-4">Keyword</div>
            <div className="col-span-3 text-center">Trend Detail</div>
            <div className="col-span-2 text-center">Volume</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="space-y-4">
            {keywords.map((item) => (
              <div 
                key={item.rank}
                onMouseEnter={() => setHoveredKeyword(item.rank)}
                onMouseLeave={() => setHoveredKeyword(null)}
                className="glass p-4 md:p-6 md:px-8 border-white/5 hover:border-white/20 transition-all group relative overflow-visible flex flex-col md:grid md:grid-cols-12 md:items-center gap-4"
              >
                {/* Background Glow */}
                <div className={`absolute -right-20 -top-20 w-40 h-40 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity bg-linear-to-br ${getRankColor(item.rank)}`} />

                {/* Rank */}
                <div className="col-span-1 flex items-center gap-4 md:gap-0">
                  <span className={`text-2xl font-black ${item.rank <= 3 ? "text-white" : "text-slate-600"}`}>
                    {String(item.rank).padStart(2, '0')}
                  </span>
                  <div className="md:hidden flex items-center gap-2">
                    <span className="text-sm font-bold text-white">{item.keyword}</span>
                    <TrendIcon change={item.change} />
                  </div>
                </div>

                {/* Keyword (Desktop) */}
                <div className="hidden md:col-span-4 md:flex items-center gap-3 relative">
                  <div 
                    className="flex items-center gap-2 group cursor-pointer"
                    onMouseEnter={() => setHoveredKeyword(item.rank)}
                    onMouseLeave={() => setHoveredKeyword(null)}
                  >
                    <span className="text-lg font-bold text-slate-200 group-hover:text-amber-400 transition-colors">
                      {item.keyword}
                    </span>
                    <HelpCircle className="w-4 h-4 text-slate-600 group-hover:text-amber-500 transition-colors" />
                    
                    {/* Hover Tooltip - Wider and clearer */}
                    <AnimatePresence>
                      {hoveredKeyword === item.rank && (
                        <motion.div 
                          initial={{ opacity: 0, x: 15, scale: 0.98 }}
                          animate={{ opacity: 1, x: 0, scale: 1 }}
                          exit={{ opacity: 0, x: 15, scale: 0.98 }}
                          className="absolute left-full ml-5 top-1/2 -translate-y-1/2 w-80 z-[100] pointer-events-none"
                        >
                          <div className="glass-morphism p-6 rounded-3xl border border-white/20 shadow-[0_30px_60px_rgba(0,0,0,0.6)] space-y-5 backdrop-blur-2xl bg-black/90">
                            <div className="space-y-2">
                              <div className="flex items-center gap-2 text-[10px] font-black text-cyan-400 uppercase tracking-[0.2em]">
                                <Activity className="w-3.5 h-3.5" />
                                MARKET INSIGHT
                              </div>
                              <div className="flex items-baseline justify-between">
                                <span className="text-xs text-slate-400">예상 월간 검색량</span>
                                <span className="text-lg font-black text-white">{item.searchVolume || "분석중"}</span>
                              </div>
                            </div>
                            
                            <div className="space-y-3">
                              <div className="flex items-center gap-2 text-[10px] font-black text-amber-400 uppercase tracking-[0.2em]">
                                <Tag className="w-3.5 h-3.5" />
                                RELATED KEYWORDS
                              </div>
                              <div className="flex flex-wrap gap-2">
                                {item.relatedKeywords?.map((rel, idx) => (
                                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200 hover:text-white transition-colors">
                                    {rel}
                                  </span>
                                )) || <span className="text-xs text-slate-600">데이터 로딩중...</span>}
                              </div>
                            </div>
                            
                            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-500 italic">
                                <span>* AI 기반 실시간 분석</span>
                                <div className="flex gap-1">
                                  <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
                                  <span className="text-emerald-500/80 not-italic font-bold">LIVE</span>
                                </div>
                            </div>
                          </div>
                          {/* Tooltip Arrow (Left side) */}
                          <div className="w-4 h-4 bg-black border-l border-t border-white/20 -rotate-45 absolute -left-2 top-1/2 -translate-y-1/2" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                  {item.rank <= 3 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-black text-amber-500 uppercase tracking-tighter">Hot</span>
                  )}
                </div>

                {/* Trend Info */}
                <div className="col-span-3 flex justify-center items-center">
                   <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5">
                      <TrendIcon change={item.change} />
                      <span className="text-xs font-bold text-slate-400 capitalize">{item.change}</span>
                      <div className="w-px h-3 bg-white/10 mx-1" />
                      <span className="text-[10px] font-medium text-slate-500">{item.searchVolume} hits</span>
                   </div>
                </div>

                {/* Volume */}
                <div className="col-span-2 flex justify-center items-center">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1">
                      {[1, 2, 3].map((i) => (
                        <div 
                          key={i}
                          className={`w-1.5 h-3 rounded-full transition-colors ${
                            i <= (item.volume === "High" ? 3 : item.volume === "Medium" ? 2 : 1)
                            ? i === 3 ? "bg-rose-500" : i === 2 ? "bg-amber-500" : "bg-emerald-500"
                            : "bg-white/10"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.volume}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex justify-end gap-2">
                  <button 
                    onClick={() => handleUseKeyword(item.keyword)}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-linear-to-r from-cyan-500/20 to-indigo-600/20 hover:from-cyan-500 hover:to-indigo-600 border border-white/10 hover:border-transparent rounded-xl text-xs font-bold transition-all group/btn"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="md:hidden lg:inline">글쓰기 시작</span>
                  </button>
                  <button 
                    onClick={() => window.open(`https://www.google.com/search?q=${encodeURIComponent(item.keyword)}`, '_blank')}
                    className="p-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors"
                    title="Search on Google"
                  >
                    <Search className="w-4 h-4 text-slate-500 group-hover/btn:text-white" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <footer className="mt-10 p-8 glass border-dashed border-white/10 rounded-3xl text-center">
            <h3 className="text-lg font-bold mb-2">원하는 키워드가 없나요?</h3>
            <p className="text-slate-400 text-sm mb-6">검색 트렌드는 매시간 업데이트됩니다. <br className="md:hidden" /> 내일 다시 방문해 새로운 트렌드를 확인해 보세요.</p>
            <button 
              onClick={() => router.push("/dashboard/title-generator")}
              className="px-8 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-sm font-bold transition-all flex items-center gap-2 mx-auto"
            >
              <Sparkles className="w-4 h-4 text-cyan-400" />
              직접 키워드로 제목 만들기
            </button>
          </footer>
        </div>
      )}
    </div>
  );
}

function TrendIcon({ change }: { change: "up" | "down" | "stable" }) {
  if (change === "up") return <ArrowUpRight className="w-4 h-4 text-rose-500" />;
  if (change === "down") return <ArrowDownRight className="w-4 h-4 text-cyan-500" />;
  return <Minus className="w-4 h-4 text-slate-500" />;
}

function getRankColor(rank: number) {
  if (rank === 1) return "from-amber-500 to-orange-600";
  if (rank === 2) return "from-slate-300 to-slate-400";
  if (rank === 3) return "from-orange-400 to-orange-500";
  return "from-cyan-500 to-indigo-600";
}

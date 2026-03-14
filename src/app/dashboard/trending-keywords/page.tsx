"use client";

import { useEffect, useState } from "react";
import { TrendingUp, ArrowUpRight, ArrowDownRight, Minus, Search, Calendar, RefreshCw, BarChart3, Sparkles, Activity, Tag, HelpCircle, X } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface Keyword {
  rank: number;
  keyword: string;
  target: string;
  change: "up" | "down" | "stable";
  strength: number; // 1-100 score
  searchVolume?: string;
  relatedKeywords?: string[];
  reason?: string;
  targetAudience?: string;
  contentTip?: string;
}

export default function TrendingKeywords() {
  const [date, setDate] = useState("");
  const [keywords, setKeywords] = useState<Keyword[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedKeywordRank, setSelectedKeywordRank] = useState<number | null>(null);
  const [category, setCategory] = useState("all");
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

  const fetchTrendingKeywords = async (targetCategory: string = category) => {
    setLoading(true);
    try {
      const response = await fetch(`/api/trending-keywords?category=${targetCategory}`);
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
    fetchTrendingKeywords("all");
  }, []);

  const handleCategoryChange = (newCategory: string) => {
    if (newCategory === category) return;
    setCategory(newCategory);
    fetchTrendingKeywords(newCategory);
  };

  const handleUseKeyword = (keyword: string) => {
    // Redirect to SEO Analyzer with the keyword pre-filled
    const params = new URLSearchParams({ keyword });
    router.push(`/dashboard/seo-analyzer?${params.toString()}`);
  };

  return (
    <div className="p-8 max-w-screen-2xl mx-auto">
      <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-amber-500" />
            영악한 트렌드 키워드
          </h1>
          <p className="text-slate-400 mt-2">오늘 가장 뜨거운 이슈와 키워드를 실시간으로 확인하세요.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-4">
          {/* Category Tabs */}
          <div className="flex p-1 bg-white/5 border border-white/10 rounded-xl overflow-x-auto max-w-[calc(100vw-300px)]">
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
            <div className="col-span-2 text-center">Trend Strength</div>
            <div className="col-span-2 text-right">Action</div>
          </div>

          <div className="space-y-4">
            {keywords.map((item) => (
              <div 
                key={item.rank}
                onClick={() => setSelectedKeywordRank(selectedKeywordRank === item.rank ? null : item.rank)}
                className={`glass p-4 md:p-6 md:px-8 border-white/5 hover:border-white/20 transition-all group relative overflow-visible flex flex-col md:grid md:grid-cols-12 md:items-center gap-4 cursor-pointer ${
                  selectedKeywordRank === item.rank ? "ring-2 ring-amber-500/50 border-amber-500/30 bg-white/5" : ""
                }`}
              >
                {/* Background Glow */}
                <div className={`absolute -right-20 -top-20 w-40 h-40 blur-[80px] opacity-0 group-hover:opacity-20 transition-opacity bg-linear-to-br ${getRankColor(item.rank)}`} />

                {/* Enriched Insight Card - Click to Open */}
                <AnimatePresence>
                  {selectedKeywordRank === item.rank && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95, y: -10 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95, y: -10 }}
                      onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
                      className="absolute left-0 md:left-20 top-[110%] w-full md:w-[600px] z-[100] cursor-default"
                    >
                      <div className="glass-morphism p-8 rounded-[40px] border border-white/20 shadow-[0_40px_80px_rgba(0,0,0,0.8)] space-y-8 backdrop-blur-3xl bg-black/95">
                        <div className="flex items-start justify-between">
                          <div className="space-y-1">
                            <div className="flex items-center gap-2 text-[10px] font-black text-amber-400 uppercase tracking-[0.2em]">
                              <Activity className="w-3.5 h-3.5" />
                              DEEP TREND INSIGHT
                            </div>
                            <h2 className="text-3xl font-black text-white italic tracking-tighter">
                              {item.rank.toString().padStart(2, '0')}. {item.keyword}
                            </h2>
                          </div>
                          <button 
                            onClick={() => setSelectedKeywordRank(null)}
                            className="p-2 hover:bg-white/10 rounded-full transition-colors group/close"
                          >
                            <X className="w-5 h-5 text-slate-500 group-hover/close:text-white transition-colors" />
                          </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-6">
                            {/* Target & Reason */}
                            <div className="space-y-4">
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-black text-slate-500 uppercase">Target Audience</span>
                                <div className="p-3 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-slate-200">
                                  {item.targetAudience || "전 연령층"}
                                </div>
                              </div>
                              <div className="space-y-1.5">
                                <span className="text-[10px] font-black text-slate-500 uppercase">Trend Reason</span>
                                <p className="text-xs leading-relaxed text-slate-400 font-medium">
                                  {item.reason || "최근 소셜 미디어 및 뉴스에서 화제가 되고 있는 키워드입니다."}
                                </p>
                              </div>
                            </div>

                            {/* Stats */}
                            <div className="grid grid-cols-2 gap-3">
                              <div className="p-4 bg-linear-to-br from-white/5 to-transparent border border-white/10 rounded-3xl">
                                <span className="block text-[9px] font-black text-slate-500 uppercase mb-1">Search volume</span>
                                <span className="text-sm font-black text-white">{item.searchVolume}</span>
                              </div>
                              <div className="p-4 bg-linear-to-br from-white/5 to-transparent border border-white/10 rounded-3xl">
                                <span className="block text-[9px] font-black text-slate-500 uppercase mb-1">Intensity</span>
                                <span className="text-sm font-black text-amber-400">{item.strength}%</span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-6">
                            {/* Related Keywords */}
                            <div className="space-y-3">
                              <span className="text-[10px] font-black text-slate-500 uppercase">Related Keywords</span>
                              <div className="flex flex-wrap gap-2">
                                {item.relatedKeywords?.map((rel, idx) => (
                                  <span key={idx} className="px-3 py-1.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-400">
                                    {rel}
                                  </span>
                                ))}
                              </div>
                            </div>

                            {/* Content Tip */}
                            <div className="p-5 bg-amber-500/5 border border-amber-500/20 rounded-3xl space-y-2">
                              <div className="flex items-center gap-2 text-[10px] font-black text-amber-500">
                                <Sparkles className="w-3.5 h-3.5" />
                                WRITING TIP
                              </div>
                              <p className="text-[11px] leading-relaxed text-slate-300 font-bold">
                                {item.contentTip || "키워드의 최신 소식과 함께 개인적인 의견을 덧붙여 보세요."}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                          <span className="text-[10px] text-slate-600 italic">Analyzed by AI Trend Engine</span>
                          <div className="flex gap-4">
                            <a 
                              href={`https://search.naver.com/search.naver?query=${encodeURIComponent(item.keyword)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[10px] font-black text-emerald-400 flex items-center gap-1.5 border-b border-emerald-400/30 pb-0.5 hover:border-emerald-400 transition-all"
                            >
                              네이버에서 조사하기
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                            <button 
                              onClick={() => handleUseKeyword(item.keyword)}
                              className="text-[10px] font-black text-cyan-400 flex items-center gap-1.5 border-b border-cyan-400/30 pb-0.5 hover:border-cyan-400 transition-all"
                            >
                              바로 글쓰기 시작
                              <ArrowUpRight className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                      
                      {/* Connector Line/Indicator */}
                      <div className="absolute -top-4 left-10 md:left-20 w-px h-10 bg-linear-to-b from-amber-500/50 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>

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
                <div className="hidden md:col-span-4 md:flex items-center gap-3">
                  <span className="text-lg font-bold text-slate-200 group-hover:text-amber-400 transition-colors">
                    {item.keyword}
                  </span>
                  <HelpCircle className="w-4 h-4 text-slate-600 group-hover:text-amber-500 transition-colors" />
                  {item.rank <= 3 && (
                    <span className="px-2 py-0.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-black text-amber-500 uppercase tracking-tighter">Hot</span>
                  )}
                </div>

                {/* Trend Info */}
                <div className="col-span-3 flex justify-center items-center">
                   <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/5 whitespace-nowrap overflow-hidden">
                      <TrendIcon change={item.change} />
                      <span className="text-xs font-bold text-slate-400 capitalize">{item.change}</span>
                      <div className="w-px h-3 bg-white/10 mx-1" />
                      <span className="text-[10px] font-medium text-slate-500">{item.searchVolume} hits</span>
                   </div>
                </div>

                {/* Strength Gauge Bar */}
                <div className="col-span-2 flex flex-col items-center gap-1.5 justify-center">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((i) => {
                      const isActive = (item.strength || 0) >= i * 20;
                      return (
                        <div 
                          key={i}
                          className={`w-3 h-1.5 rounded-full transition-all duration-500 ${
                            isActive 
                            ? (i <= 2 ? "bg-emerald-500" : i <= 4 ? "bg-amber-500" : "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.4)]")
                            : "bg-white/5"
                          }`}
                        />
                      );
                    })}
                  </div>
                  <span className="text-[10px] font-bold text-slate-500 tracking-tighter">
                    {item.strength}% intensity
                  </span>
                </div>

                {/* Actions */}
                <div className="col-span-2 flex justify-end gap-2 relative z-10">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUseKeyword(item.keyword);
                    }}
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-6 py-2 bg-linear-to-r from-cyan-500/20 to-indigo-600/20 hover:from-cyan-500 hover:to-indigo-600 border border-white/10 hover:border-transparent rounded-xl text-xs font-bold transition-all group/btn"
                  >
                    <BarChart3 className="w-4 h-4" />
                    <span className="md:hidden lg:inline">글쓰기 시작</span>
                  </button>
                  <a 
                    href={`https://search.naver.com/search.naver?query=${encodeURIComponent(item.keyword)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors group/search-btn flex items-center justify-center cursor-pointer"
                    title="Naver에서 검색"
                  >
                    <Search className="w-4 h-4 text-slate-500 group-hover/search-btn:text-emerald-400 transition-colors" />
                  </a>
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

"use client";

import { useState, useEffect } from "react";
import { Sparkles, Crown, Calendar, Search, ArrowUpRight, BarChart3, ChevronRight, RefreshCw, Lock, Star, Zap, Info } from "lucide-react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

interface MonthlyKeyword {
  keyword: string;
  volume: string;
  reason: string;
}

interface GoldenKeyword {
  keyword: string;
  score: number;
  volume: string;
  competition: string;
  reason: string;
  contentTip: string;
}

export default function GoldenKeywords() {
  const [monthlyKeywords, setMonthlyKeywords] = useState<MonthlyKeyword[]>([]);
  const [goldenKeywords, setGoldenKeywords] = useState<GoldenKeyword[]>([]);
  const [loadingMonthly, setLoadingMonthly] = useState(true);
  const [loadingGolden, setLoadingGolden] = useState(false);
  const [currentDate, setCurrentDate] = useState("");
  const [currentMonth, setCurrentMonth] = useState("");
  const router = useRouter();

  const fetchMonthly = async () => {
    setLoadingMonthly(true);
    try {
      const res = await fetch("/api/golden-keywords?mode=monthly");
      const data = await res.json();
      setMonthlyKeywords(data.keywords);
      setCurrentDate(data.date);
    } catch (error) {
      console.error("Monthly fetch error:", error);
    } finally {
      setLoadingMonthly(false);
    }
  };

  const discoverGolden = async () => {
    setLoadingGolden(true);
    setGoldenKeywords([]); // Reset for animation
    try {
      const res = await fetch("/api/golden-keywords?mode=golden");
      const data = await res.json();
      setGoldenKeywords(data.keywords);
    } catch (error) {
      console.error("Golden discovery error:", error);
    } finally {
      setLoadingGolden(false);
    }
  };

  useEffect(() => {
    setCurrentMonth(`${new Date().getMonth() + 1}`);
    fetchMonthly();
  }, []);

  const handleUseKeyword = (keyword: string) => {
    const params = new URLSearchParams({ keyword });
    router.push(`/dashboard/seo-analyzer?${params.toString()}`);
  };

  return (
    <div className="p-4 md:p-8 max-w-screen-2xl mx-auto space-y-12 pb-20">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-black text-amber-500 uppercase tracking-widest">
            <Crown className="w-3 h-3" />
            Premium Discovery
          </div>
          <h1 className="text-4xl font-black text-white italic tracking-tighter flex items-center gap-3">
            영악한 키워드 발굴기
          </h1>
          <p className="text-slate-400 font-medium">문서량은 적고 검색량은 많은 '돈 되는' 틈새 키워드를 발굴하세요.</p>
        </div>

        <div className="glass px-6 py-3 rounded-2xl border-white/5 flex items-center gap-3">
          <Calendar className="w-5 h-5 text-amber-500" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black text-slate-500 uppercase leading-none">Analysis Target</span>
            <span className="text-lg font-black text-white tracking-tighter">{currentDate || "--.--"}</span>
          </div>
        </div>
      </header>

      {/* Section 1: Monthly Hub */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-black text-white flex items-center gap-2">
            <Star className="w-5 h-5 text-amber-400" />
            {currentMonth || "--"}월 인기 급상승 테마
          </h2>
          <button 
            onClick={fetchMonthly}
            className="text-xs font-bold text-slate-500 hover:text-white transition-colors flex items-center gap-1"
          >
            <RefreshCw className={`w-3 h-3 ${loadingMonthly ? "animate-spin" : ""}`} />
            새로고침
          </button>
        </div>

        {loadingMonthly ? (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} className="h-32 glass border-white/5 animate-pulse rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
            {monthlyKeywords.map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="glass p-5 border-white/5 hover:border-amber-500/30 transition-all group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4 text-amber-500" />
                </div>
                <span className="text-xs font-black text-slate-600 mb-1 block">#{idx + 1}</span>
                <h3 className="text-lg font-black text-slate-200 group-hover:text-white transition-colors tracking-tight mb-2">
                  {item.keyword}
                </h3>
                <div className="flex flex-col gap-1">
                  <span className="text-[10px] font-bold text-amber-500/80 uppercase">{item.volume} pv</span>
                  <p className="text-[10px] text-slate-500 leading-tight line-clamp-2">{item.reason}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Section 2: Golden Discovery */}
      <section className="relative">
        {/* Decorative Background */}
        <div className="absolute inset-0 bg-linear-to-b from-amber-500/5 to-transparent rounded-[40px] pointer-events-none -m-4" />
        
        <div className="relative glass p-8 md:p-12 rounded-[40px] border-amber-500/20 shadow-[0_40px_80px_rgba(0,0,0,0.4)] overflow-hidden">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <div className="space-y-4">
              <div className="w-20 h-20 bg-linear-to-br from-amber-400 to-orange-600 rounded-3xl mx-auto flex items-center justify-center shadow-[0_0_40px_rgba(245,158,11,0.3)]">
                <Zap className="w-10 h-10 text-white fill-current" />
              </div>
              <h2 className="text-3xl md:text-5xl font-black text-white italic tracking-tighter">
                황금 키워드 무작위 발굴
              </h2>
              <p className="text-slate-400 font-medium md:text-lg">
                네이버 블로그 데이터를 분석하여 포화도가 낮고 <br className="hidden md:block"/> 검색량 대비 유입 가능성이 높은 3개의 황금 키워드를 선별합니다.
              </p>
            </div>

            <button 
              onClick={discoverGolden}
              disabled={loadingGolden}
              className="px-12 py-5 bg-linear-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 rounded-2xl text-lg font-black text-black shadow-2xl shadow-amber-500/20 transition-all disabled:opacity-50 disabled:scale-95 group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                {loadingGolden ? <RefreshCw className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                황금키워드 3개 찾기
              </span>
              <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-500 skew-x-12" />
            </button>

            <AnimatePresence>
              {goldenKeywords.length > 0 && (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10"
                >
                  {goldenKeywords.map((item, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="glass p-6 rounded-3xl border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10 transition-all space-y-4 text-left group"
                    >
                      <div className="flex justify-between items-start">
                        <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-black font-black text-xs">
                          {item.score}
                        </div>
                        <span className="text-[9px] font-black text-amber-500 uppercase tracking-widest">{item.competition}</span>
                      </div>
                      
                      <div className="space-y-1">
                        <h4 className="text-lg font-black text-white italic group-hover:text-amber-400 transition-colors">
                          {item.keyword}
                        </h4>
                        <p className="text-[10px] text-slate-500 font-bold line-clamp-2 leading-tight">
                          {item.reason}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-white/10 space-y-3">
                        <div className="p-3 bg-black/40 rounded-xl">
                          <div className="flex items-center gap-1.5 text-[9px] font-black text-amber-500 mb-1">
                            <Zap className="w-3 h-3" />
                            GOLDEN TIP
                          </div>
                          <p className="text-[10px] text-slate-300 leading-normal font-medium">
                            {item.contentTip}
                          </p>
                        </div>
                        
                        <button 
                           onClick={() => handleUseKeyword(item.keyword)}
                           className="w-full py-2 bg-white/5 hover:bg-amber-500 hover:text-black rounded-xl text-[10px] font-black transition-all flex items-center justify-center gap-1"
                        >
                          글쓰기 시작
                          <ChevronRight className="w-3 h-3" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>

            {loadingGolden && (
              <div className="pt-10 flex flex-col items-center gap-4">
                <div className="flex gap-2">
                  {[1, 2, 3].map(i => (
                    <motion.div 
                      key={i}
                      animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                      className="w-3 h-3 rounded-full bg-amber-500"
                    />
                  ))}
                </div>
                <p className="text-amber-500/60 font-black text-xs uppercase tracking-widest">Digging for Gold...</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 3: Professional Info */}
      <footer className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10">
        <div className="glass p-6 border-white/5 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
            <Search className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-black text-white">압도적 유입량 보장</h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">단순 뉴스 크롤링이 아닌 수년간의 시즌별 통계 모델을 통해 매년 이맘때 검색량이 폭발하는 주제를 선점합니다.</p>
        </div>
        <div className="glass p-6 border-white/5 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-black text-white">블루오션 틈새 공략</h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">네이버 검색량 대비 블로그 발행량이 압도적으로 적은 블루오션을 타겟팅하여 내 글의 상위 노출 확률을 극대화합니다.</p>
        </div>
        <div className="glass p-6 border-white/5 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center text-amber-400">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-black text-white">매일 무작위 추천</h4>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">모든 유저에게 동일한 키워드를 주지 않습니다. 랜덤 샘플링을 통해 나만의 독창적인 콘텐츠 경쟁력을 보호합니다.</p>
        </div>
      </footer>
    </div>
  );
}

"use client";

import { useState, useMemo } from "react";
import { Type, Copy, Check, Trash2, Clock, AlignLeft, Hash, FileText } from "lucide-react";

export default function WordCounter() {
  const [content, setContent] = useState("");
  const [copied, setCopied] = useState(false);

  // Statistics calculation
  const stats = useMemo(() => {
    const text = content.trim();
    
    // Character counts
    const charCountWithSpaces = content.length;
    const charCountNoSpaces = content.replace(/\s/g, "").length;
    
    // Word count (refined for Korean and English)
    const words = text ? text.split(/\s+/).filter(word => word.length > 0) : [];
    const wordCount = words.length;
    
    // Paragraph count
    const paragraphs = text ? text.split(/\n+/).filter(p => p.trim().length > 0) : [];
    const paragraphCount = paragraphs.length;
    
    // Reading time (Average 200 words per minute for general content)
    const minutes = Math.ceil(wordCount / 200) || 0;
    
    return {
      charCountWithSpaces,
      charCountNoSpaces,
      wordCount,
      paragraphCount,
      readingTime: minutes
    };
  }, [content]);

  const copyToClipboard = () => {
    if (!content) return;
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const clearContent = () => {
    if (window.confirm("내용을 모두 삭제하시겠습니까?")) {
      setContent("");
    }
  };

  return (
    <div className="p-8 max-w-screen-2xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Type className="w-8 h-8 text-emerald-400" />
          영악한 글자수 체크기
        </h1>
        <p className="text-slate-400 mt-2">입력한 텍스트의 글자수와 다양한 통계를 실시간으로 확인하세요.</p>
      </header>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Input Area */}
        <section className="lg:col-span-3 flex flex-col space-y-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Content Input
            </h2>
            <div className="flex gap-4">
              <button 
                onClick={copyToClipboard}
                disabled={!content}
                className="text-[10px] font-bold text-slate-500 hover:text-emerald-400 uppercase transition-colors flex items-center gap-1 group disabled:opacity-30"
              >
                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 group-hover:scale-110 transition-transform" />}
                {copied ? "Copied" : "Copy All"}
              </button>
              <button 
                onClick={clearContent}
                disabled={!content}
                className="text-[10px] font-bold text-slate-500 hover:text-rose-400 uppercase transition-colors flex items-center gap-1 group disabled:opacity-30"
              >
                <Trash2 className="w-3 h-3 group-hover:scale-110 transition-transform" />
                Clear
              </button>
            </div>
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-linear-to-r from-emerald-500/20 to-cyan-500/20 rounded-2xl blur-sm opacity-50 group-hover:opacity-100 transition-opacity" />
            <textarea 
              placeholder="여기에 글을 입력하거나 붙여넣으세요..."
              className="relative w-full h-[600px] bg-dark-bg/80 border border-white/10 rounded-2xl py-8 px-8 focus:border-emerald-500/50 outline-none transition-all resize-none leading-relaxed text-lg text-slate-200"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              spellCheck={false}
            />
          </div>
        </section>

        {/* Stats Column */}
        <section className="space-y-6">
          <h2 className="text-sm font-bold text-slate-500 uppercase tracking-widest px-2 flex items-center gap-2">
            <Hash className="w-4 h-4" />
            Statistics
          </h2>
          
          <div className="grid grid-cols-1 gap-4">
            <StatCard 
              label="공백 포함" 
              value={stats.charCountWithSpaces} 
              unit="자" 
              icon={<Type className="w-5 h-5 text-emerald-400" />}
              highlight={content.length > 0}
            />
            <StatCard 
              label="공백 제외" 
              value={stats.charCountNoSpaces} 
              unit="자" 
              icon={<Hash className="w-5 h-5 text-cyan-400" />}
              highlight={content.length > 0}
            />
            <StatCard 
              label="단어 수" 
              value={stats.wordCount} 
              unit="개" 
              icon={<AlignLeft className="w-5 h-5 text-indigo-400" />}
              highlight={content.length > 0}
            />
            <StatCard 
              label="단락 수" 
              value={stats.paragraphCount} 
              unit="개" 
              icon={<FileText className="w-5 h-5 text-purple-400" />}
              highlight={content.length > 0}
            />
            <StatCard 
              label="예상 읽기 시간" 
              value={stats.readingTime} 
              unit="분" 
              icon={<Clock className="w-5 h-5 text-orange-400" />}
              highlight={content.length > 0}
            />
          </div>

          <div className="glass p-6 rounded-2xl border-white/5 mt-8">
            <p className="text-xs text-slate-500 leading-relaxed">
              * 글자수 정보는 실시간으로 업데이트됩니다. <br />
              * 단어 수는 공백을 기준으로 계산됩니다. <br />
              * 읽기 시간은 평균 1분당 200단어 기준으로 산출되었습니다.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatCard({ label, value, unit, icon, highlight }: { label: string, value: number, unit: string, icon: React.ReactNode, highlight: boolean }) {
  return (
    <div className={`glass p-5 rounded-2xl border-white/5 transition-all duration-500 ${highlight ? "border-white/10 scale-102" : "opacity-60"}`}>
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-lg bg-white/5 border border-white/5">
          {icon}
        </div>
        <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">{label}</span>
      </div>
      <div className="flex items-baseline gap-1">
        <span className={`text-2xl font-black ${highlight ? "text-white" : "text-slate-600"}`}>
          {new Intl.NumberFormat("en-US").format(value)}
        </span>
        <span className="text-xs font-bold text-slate-500">{unit}</span>
      </div>
    </div>
  );
}

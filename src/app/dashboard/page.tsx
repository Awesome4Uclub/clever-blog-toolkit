import Link from "next/link";
import { Sparkles, BarChart3, Edit3, ChevronRight, Type, TrendingUp, Crown } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="p-8 max-w-screen-2xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
        <p className="text-slate-400">어떤 도구를 사용하여 글쓰기를 시작해볼까요?</p>
      </header>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        <ToolCard 
          href="/dashboard/trending-keywords"
          icon={<TrendingUp className="w-8 h-8 text-amber-400" />}
          title="영악한 트렌드 키워드"
          description="오늘 가장 많이 검색된 인기 키워드 10을 확인하세요."
          stats="Daily TOP 10"
        />
        <ToolCard 
          href="/dashboard/golden-keywords"
          icon={<Crown className="w-8 h-8 text-amber-500" />}
          title="영악한 키워드 발굴기"
          description="수익성 높은 블루오션 틈새 키워드와 월별 트렌드를 발굴하세요."
          stats="AI Niche Discovery"
        />
        <ToolCard 
          href="/dashboard/title-generator"
          icon={<Sparkles className="w-8 h-8 text-cyan-400" />}
          title="영악한 제목 생성기"
          description="키워드를 기반으로 클릭하고 싶은 매력적인 제목을 생성합니다."
          stats="100+ patterns available"
        />
        <ToolCard 
          href="/dashboard/seo-analyzer"
          icon={<BarChart3 className="w-8 h-8 text-indigo-400" />}
          title="영악한 블로그 분석기"
          description="작성 중인 글의 실시간 SEO 점수를 확인하고 개선하세요."
          stats="8 key metrics checked"
        />
        <ToolCard 
          href="/dashboard/anti-ai"
          icon={<Edit3 className="w-8 h-8 text-rose-400" />}
          title="영악한 AI 글쓰기"
          description="AI 도구의 흔적을 지우고 더 인간적인 문체로 다듬어줍니다."
          stats="Natural humanization"
        />
        <ToolCard 
          href="/dashboard/word-counter"
          icon={<Type className="w-8 h-8 text-emerald-400" />}
          title="영악한 글자수 체크기"
          description="입력한 글의 글자수와 단어수를 실시간으로 확인하세요."
          stats="Real-time analysis"
        />
      </div>
    </div>
  );
}

function ToolCard({ href, icon, title, description, stats }: { href: string, icon: React.ReactNode, title: string, description: string, stats: string }) {
  return (
    <Link href={href} className="glass p-6 rounded-2xl border-white/10 card-hover group block relative overflow-hidden">
      <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <ChevronRight className="w-5 h-5 text-slate-500" />
      </div>
      <div className="mb-6">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-sm text-slate-400 mb-6 leading-relaxed">{description}</p>
      <div className="pt-4 border-t border-white/5 flex items-center justify-between">
        <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{stats}</span>
        <span className="text-xs font-semibold text-cyan-400 group-hover:underline">Start Tool</span>
      </div>
    </Link>
  );
}

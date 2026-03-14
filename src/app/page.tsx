import Link from "next/link";
import { Sparkles, BarChart3, Edit3, ArrowRight, Zap, TrendingUp, Crown, Type } from "lucide-react";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-linear-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">A4uBiz SEO Toolkit</span>
          </div>
          <div className="flex gap-4">
            <Link href="/login" className="px-4 py-2 text-sm font-medium hover:text-cyan-400 transition-colors">
              Log in
            </Link>
            <Link href="/dashboard" className="btn-primary text-sm px-5 py-2">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full -z-10" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass border-white/10 text-xs font-semibold text-cyan-400 mb-6 animate-float">
            <Sparkles className="w-3 h-3" />
            <span>1인 기업가를 위한 황금 블로그 무기고</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight leading-[1.1]">
            글 하나로
            <br />
            <span className="text-gradient">상위 노출 · 유입 · 수익</span>까지.
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            트렌드 키워드 선점부터 황금 키워드 발굴, 제목 최적화,
            AI 흔적 제거까지.<br className="hidden md:block" />
            <strong className="text-white">영악한 6가지 도구</strong>가 당신의 블로그를 검색 1위로 끌어올립니다.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2">
              무료로 시작하기 <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#features" className="glass px-8 py-3 rounded-lg font-semibold hover:bg-white/5 transition-all text-center">
              기능 둘러보기
            </a>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-black text-white tracking-tight mb-3">
              영악한 도구 6가지
            </h2>
            <p className="text-slate-400 font-medium">1인 기업가를 위한 완전한 블로그 SEO 솔루션</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<TrendingUp className="w-6 h-6 text-amber-400" />}
              title="영악한 트렌드 키워드"
              description="오늘 가장 많이 검색된 인기 키워드 TOP 10을 확인하고 콘텐츠 주제를 선점하세요."
              color="amber"
            />
            <FeatureCard 
              icon={<Crown className="w-6 h-6 text-amber-500" />}
              title="영악한 키워드 발굴기"
              description="1인기업·소상공인 분야 중 문서량은 적고 검색량은 많은 황금 키워드 3개를 발굴합니다."
              color="amber"
            />
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-cyan-400" />}
              title="영악한 제목 생성기"
              description="키워드만 입력하면 클릭률(CTR)이 높은 최적의 블로그 제목을 즉시 생성합니다."
              color="cyan"
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6 text-indigo-400" />}
              title="영악한 블로그 분석기"
              description="작성한 글의 키워드 밀도, 구조, 가독성을 분석하여 상위 노출 점수를 매겨줍니다."
              color="indigo"
            />
            <FeatureCard 
              icon={<Edit3 className="w-6 h-6 text-rose-400" />}
              title="영악한 AI 글쓰기"
              description="AI가 쓴 글의 패턴을 분석하여 자연스러운 휴먼 라이팅 스타일로 변환합니다."
              color="rose"
            />
            <FeatureCard 
              icon={<Type className="w-6 h-6 text-emerald-400" />}
              title="영악한 글자수 체크기"
              description="입력한 글의 글자수와 단어수를 실시간으로 확인하여 최적의 분량을 유지하세요."
              color="emerald"
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-12 px-6 border-t border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 opacity-50">
            <Zap className="w-4 h-4" />
            <span className="text-sm font-semibold">A4uBiz SEO Toolkit</span>
          </div>
          <p className="text-sm text-slate-500">© 2026 A4uBiz SEO Toolkit. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

function FeatureCard({ icon, title, description, color }: { icon: React.ReactNode, title: string, description: string, color: string }) {
  return (
    <div className="glass p-8 rounded-2xl card-hover border-white/10 group">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 bg-${color}-500/10 group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold mb-3">{title}</h3>
      <p className="text-slate-400 leading-relaxed text-sm">
        {description}
      </p>
    </div>
  );
}

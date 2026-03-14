import Link from "next/link";
import { Sparkles, BarChart3, Edit3, ArrowRight, Zap } from "lucide-react";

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
            <span>AI-Powered Writing Assistant</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            블로그 글을 더 많이, 더 잘, <br />
            <span className="text-gradient">더 사람처럼.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            1인 기업가를 위한 최적의 SEO 라이팅 솔루션. <br className="hidden md:block" />
            검색 상위 노출을 위한 제목 생성부터 AI 티 제거까지 한 번에 해결하세요.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/dashboard" className="btn-primary text-lg px-8 py-3 flex items-center justify-center gap-2">
              무료로 시작하기 <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="glass px-8 py-3 rounded-lg font-semibold hover:bg-white/5 transition-all">
              기능 둘러보기
            </button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 bg-slate-950/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Sparkles className="w-6 h-6 text-cyan-400" />}
              title="SEO 제목 생성기"
              description="키워드만 입력하면 클릭률(CTR)이 높은 최적의 블로그 제목을 즉시 생성합니다."
              color="cyan"
            />
            <FeatureCard 
              icon={<BarChart3 className="w-6 h-6 text-indigo-400" />}
              title="블로그 SEO 분석기"
              description="작성한 글의 키워드 밀도, 구조, 가독성을 분석하여 상위 노출 점수를 매겨줍니다."
              color="indigo"
            />
            <FeatureCard 
              icon={<Edit3 className="w-6 h-6 text-rose-400" />}
              title="Anti-AI Writer"
              description="AI가 쓴 글의 패턴을 분석하여 자연스러운 휴먼 라이팅 스타일로 변환합니다."
              color="rose"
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

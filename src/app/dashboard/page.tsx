import Link from "next/link";
import { Sparkles, BarChart3, Edit3, ChevronRight, LayoutDashboard, Settings, User } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-dark-bg">
      {/* Sidebar */}
      <aside className="w-64 border-r border-white/5 bg-black/20 flex flex-col">
        <div className="p-6 border-b border-white/5 flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-linear-to-br from-cyan-500 to-indigo-600 flex items-center justify-center">
            <span className="text-white font-bold text-xs font-mono">ST</span>
          </div>
          <span className="font-bold">SEO Toolkit</span>
        </div>
        
        <nav className="flex-1 p-4 space-y-2">
          <SidebarLink href="/dashboard" icon={<LayoutDashboard className="w-4 h-4" />} label="Dashboard" active />
          <div className="pt-4 pb-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-widest">Tools</div>
          <SidebarLink href="/dashboard/title-generator" icon={<Sparkles className="w-4 h-4" />} label="Title Generator" />
          <SidebarLink href="/dashboard/seo-analyzer" icon={<BarChart3 className="w-4 h-4" />} label="SEO Analyzer" />
          <SidebarLink href="/dashboard/anti-ai" icon={<Edit3 className="w-4 h-4" />} label="Anti-AI Writer" />
        </nav>

        <div className="p-4 border-t border-white/5">
          <SidebarLink href="/settings" icon={<Settings className="w-4 h-4" />} label="Settings" />
          <div className="mt-4 p-3 glass rounded-xl text-center">
            <p className="text-xs text-slate-400 mb-2">Usage: 0 / 10 free</p>
            <button className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider hover:text-cyan-300">Upgrade to Pro</button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-slate-400">어떤 도구를 사용하여 글쓰기를 시작해볼까요?</p>
        </header>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <ToolCard 
            href="/dashboard/title-generator"
            icon={<Sparkles className="w-8 h-8 text-cyan-400" />}
            title="SEO 제목 생성기"
            description="키워드를 기반으로 클릭하고 싶은 매력적인 제목을 생성합니다."
            stats="100+ patterns available"
          />
          <ToolCard 
            href="/dashboard/seo-analyzer"
            icon={<BarChart3 className="w-8 h-8 text-indigo-400" />}
            title="블로그 SEO 분석기"
            description="작성 중인 글의 실시간 SEO 점수를 확인하고 개선하세요."
            stats="8 key metrics checked"
          />
          <ToolCard 
            href="/dashboard/anti-ai"
            icon={<Edit3 className="w-8 h-8 text-rose-400" />}
            title="Anti-AI Writer"
            description="AI 도구의 흔적을 지우고 더 인간적인 문체로 다듬어줍니다."
            stats="Natural humanization"
          />
        </div>
      </main>
    </div>
  );
}

function SidebarLink({ href, icon, label, active = false }: { href: string, icon: React.ReactNode, label: string, active?: boolean }) {
  return (
    <Link 
      href={href} 
      className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
        active ? "bg-cyan-500/10 text-cyan-400" : "text-slate-400 hover:bg-white/5 hover:text-white"
      }`}
    >
      {icon}
      {label}
    </Link>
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

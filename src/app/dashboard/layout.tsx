"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter, usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Sparkles, 
  BarChart3, 
  Edit3, 
  LogOut, 
  Menu, 
  X, 
  Zap,
  Loader2,
  ChevronRight,
  Type,
  TrendingUp,
  Crown
} from "lucide-react";
import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<any>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
      } else {
        setUser(session.user);
        setLoading(false);
      }
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.push("/login");
      } else {
        setUser(session.user);
        setLoading(false);
      }
    });

    return () => subscription.unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-bg flex flex-col items-center justify-center space-y-4">
        <div className="relative">
          <div className="w-16 h-16 rounded-2xl bg-linear-to-br from-cyan-500 to-indigo-600 animate-pulse" />
          <Loader2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-white animate-spin" />
        </div>
        <p className="text-slate-500 font-medium animate-pulse">인증 정보를 확인하는 중...</p>
      </div>
    );
  }

  const navItems = [
    { name: "대시보드", href: "/dashboard", icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: "영악한 트렌드 키워드", href: "/dashboard/trending-keywords", icon: <TrendingUp className="w-5 h-5" /> },
    { name: "영악한 키워드 발굴기", href: "/dashboard/golden-keywords", icon: <Crown className="w-5 h-5 text-amber-500" /> },
    { name: "영악한 제목 생성기", href: "/dashboard/title-generator", icon: <Sparkles className="w-5 h-5" /> },
    { name: "영악한 블로그 분석기", href: "/dashboard/seo-analyzer", icon: <BarChart3 className="w-5 h-5" /> },
    { name: "영악한 AI 글쓰기", href: "/dashboard/anti-ai", icon: <Edit3 className="w-5 h-5" /> },
    { name: "영악한 글자수 체크기", href: "/dashboard/word-counter", icon: <Type className="w-5 h-5" /> },
  ];

  return (
    <div className="min-h-screen bg-dark-bg flex">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 w-60 glass border-r border-white/5 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
      `}>
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="p-8 border-b border-white/5 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-linear-to-br from-cyan-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <span className="font-black tracking-tight text-white">A4uBiz SEO</span>
            </Link>
            <button className="lg:hidden p-2 text-slate-500" onClick={() => setIsSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* User Info Card */}
          <div className="p-6">
            <div className="glass p-4 rounded-2xl border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-cyan-500/20 to-indigo-600/20 border border-white/10 flex items-center justify-center text-cyan-400 font-bold">
                {user?.email?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-widest leading-none mb-1">Signed in as</p>
                <p className="text-sm font-semibold text-white truncate">{user?.email}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 space-y-2 py-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center justify-between px-4 py-3.5 rounded-xl transition-all group
                    ${isActive 
                      ? "bg-linear-to-r from-cyan-500/10 to-transparent text-cyan-400 border border-cyan-500/20 shadow-lg shadow-cyan-500/5" 
                      : "text-slate-500 hover:text-white hover:bg-white/5"}
                  `}
                >
                  <div className="flex items-center gap-3">
                    <span className={`${isActive ? "text-cyan-400" : "text-slate-500 group-hover:text-slate-300"}`}>
                      {item.icon}
                    </span>
                    <span className="font-semibold text-sm">{item.name}</span>
                  </div>
                  {isActive && <ChevronRight className="w-4 h-4 opacity-50" />}
                </Link>
              );
            })}
          </nav>

          {/* Footer / Sign Out */}
          <div className="p-6 border-t border-white/5 space-y-4">
            <button 
              onClick={handleSignOut}
              className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-rose-400 hover:bg-rose-400/5 rounded-xl transition-all group"
            >
              <LogOut className="w-5 h-5 group-hover:scale-110 transition-transform" />
              <span className="font-semibold text-sm">Sign Out</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header (Mobile) */}
        <header className="lg:hidden glass border-b border-white/5 p-4 flex items-center justify-between">
          <button className="p-2 text-slate-500" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-cyan-400" />
            <span className="font-black text-sm tracking-tight">A4uBiz SEO</span>
          </div>
          <div className="w-10 h-10" /> {/* Spacer */}
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto relative custom-scrollbar">
          {children}
        </main>
      </div>
    </div>
  );
}

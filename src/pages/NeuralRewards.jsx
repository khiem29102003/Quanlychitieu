import React from 'react';
import { Link } from 'react-router-dom';

export default function NeuralRewards() {
  return (
    <>
      
<div className="aurora-bg"></div>
{/*  TopAppBar  */}
<header className="sticky top-0 z-50 px-6 py-4 glass-panel border-b-0">
<div className="max-w-7xl mx-auto flex items-center justify-between">
<div className="flex items-center gap-4">
<div className="w-10 h-10 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden">
<img alt="User Profile" className="w-full h-full object-cover" data-alt="Abstract user profile avatar silhouette" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC8Nno4xGD3U69NLYgzkVLB04SwTwIQ6K3Sb6d2IGIzZD-odsosbUM8vDsdQ8YKHb-gUppYpUd4zMVNv1XtmwPc8sDWG_UNkTovrr5t0sYK_Q5m3bQUNEiAgUi_iMqi5uZRvryc8k_nsxpu4qnlO9XP5wbpsYLjvkVvekm3J4jVSjgy7ektdrGicyeOybaysQkZA5_25EDZxMa8T5tZEah4NcdL4OsylwjzSiRMLQtf0say5yRtQuLsk--hgNrYzLWL75bEd1Cd5rkj"/>
</div>
<h1 className="font-headline text-xl font-bold tracking-tight text-primary">Phần Thưởng & Ưu Đãi</h1>
</div>
<div className="flex items-center gap-4">
<button className="p-2 rounded-full hover:bg-surface-container-high transition-colors">
<span className="material-symbols-outlined text-on-surface-variant">notifications</span>
</button>
</div>
</div>
</header>
<main className="flex-grow max-w-7xl mx-auto w-full px-6 py-8 space-y-12 mb-24">
{/*  Reward Velocity Hero  */}
<section className="relative py-16 flex flex-col items-center justify-center text-center">
<div className="absolute inset-0 flex items-center justify-center -z-10">
<div className="w-96 h-96 rounded-full cyber-sphere animate-pulse blur-3xl"></div>
</div>
<div className="space-y-4">
<span className="font-label text-xs uppercase tracking-[0.3em] text-outline">Tích Lũy Tài Chính</span>
<div className="relative inline-block">
<h2 className="font-headline text-6xl md:text-8xl font-bold text-primary holographic-glow leading-none">
<span className="mono-data">12,450</span> <span className="text-3xl font-light opacity-60">ĐIỂM</span>
</h2>
</div>
<div className="flex items-center justify-center gap-4 mt-6">
<div className="px-6 py-2 glass-panel rounded-full border-primary/20">
<span className="text-xs font-label text-outline block uppercase tracking-wider">Tỷ Lệ Tiết Kiệm</span>
<span className="mono-data text-xl text-primary-fixed-dim font-bold">18.4%</span>
</div>
<div className="px-6 py-2 glass-panel rounded-full border-secondary/20">
<span className="text-xs font-label text-outline block uppercase tracking-wider">Ưu Đãi Tiếp Theo</span>
<span className="mono-data text-xl text-secondary font-bold">04:12:09</span>
</div>
</div>
</div>
</section>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
{/*  Yield Nodes (Asymmetrical Glass Cards)  */}
<section className="lg:col-span-5 space-y-6">
<h3 className="font-headline text-xl font-medium px-2">Các Nguồn Thu Nhập Thụ Động</h3>
<div className="space-y-6">
{/*  Card 1  */}
<div className="glass-panel p-6 rounded-xl border-l-4 border-l-primary relative group hover:bg-surface-container-high transition-all">
<div className="flex justify-between items-start">
<div className="space-y-1">
<h4 className="font-headline text-lg font-bold">Tiết Kiệm Ngân Hàng</h4>
<p className="text-sm text-on-surface-variant font-body">Bảo mật tài sản tuyệt đối</p>
</div>
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>bolt</span>
</div>
<div className="mt-6 flex justify-between items-end">
<div className="mono-data text-2xl text-primary font-bold">8,200.40 <span className="text-sm opacity-50">NETH</span></div>
<div className="text-right">
<span className="text-[10px] uppercase tracking-widest text-outline block">Node Health</span>
<div className="h-1 w-24 bg-surface-container rounded-full mt-1 overflow-hidden">
<div className="h-full bg-primary w-[94%]"></div>
</div>
</div>
</div>
</div>
{/*  Card 2  */}
<div className="glass-panel p-6 rounded-xl border-l-4 border-l-secondary relative translate-x-4">
<div className="flex justify-between items-start">
<div className="space-y-1">
<h4 className="font-headline text-lg font-bold">Liquidity Pool V3 (Optimized)</h4>
<p className="text-sm text-on-surface-variant font-body">Automated market making engine</p>
</div>
<span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: '"FILL" 1' }}>auto_awesome</span>
</div>
<div className="mt-6 flex justify-between items-end">
<div className="mono-data text-2xl text-secondary font-bold">3,120.00 <span className="text-sm opacity-50">NETH</span></div>
<div className="text-right">
<span className="text-[10px] uppercase tracking-widest text-outline block">Yield Multiplier</span>
<span className="mono-data text-secondary font-bold">2.4x</span>
</div>
</div>
</div>
{/*  Card 3  */}
<div className="glass-panel p-6 rounded-xl border-l-4 border-l-outline-variant opacity-80">
<div className="flex justify-between items-start">
<div className="space-y-1">
<h4 className="font-headline text-lg font-bold">Oracle Node Reward</h4>
<p className="text-sm text-on-surface-variant font-body">Data validation &amp; synthesis</p>
</div>
<span className="material-symbols-outlined text-outline">psychology</span>
</div>
<div className="mt-6 flex justify-between items-end">
<div className="mono-data text-2xl text-outline font-bold">1,129.60 <span className="text-sm opacity-50">NETH</span></div>
<span className="px-3 py-1 rounded bg-surface-container-lowest text-[10px] font-mono border border-outline-variant">SYNCING...</span>
</div>
</div>
</div>
</section>
{/*  Loyalty Tier Matrix  */}
<section className="lg:col-span-7 space-y-6">
<h3 className="font-headline text-xl font-medium px-2">Echelon Rewards</h3>
<div className="flex overflow-x-auto gap-6 pb-6 no-scrollbar snap-x">
{/*  Active Tier  */}
<div className="snap-center shrink-0 w-80 glass-panel p-8 rounded-xl border-primary-container/40 relative overflow-hidden ring-2 ring-primary-container/20">
<div className="absolute -top-10 -right-10 w-32 h-32 bg-primary/10 rounded-full blur-2xl"></div>
<span className="font-label text-[10px] uppercase tracking-[0.2em] text-primary-container mb-4 block">Hạng Hiện Tại</span>
<h4 className="font-headline text-3xl font-bold text-primary mb-6">Thành Viên Kim Cương</h4>
<ul className="space-y-4 font-body text-sm text-on-surface">
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                Reduced Gas Fees (90%)
                            </li>
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                Priority AI Analysis
                            </li>
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-primary text-lg">check_circle</span>
                                Instant Liquidity Access
                            </li>
</ul>
<div className="mt-10 pt-6 border-t border-outline-variant/30 flex justify-between items-center">
<span className="text-xs text-outline">Next: Diamond Architect</span>
<span className="mono-data text-xs text-primary">82% Progress</span>
</div>
</div>
{/*  Next Tier  */}
<div className="snap-center shrink-0 w-80 glass-panel p-8 rounded-xl border-outline-variant/30 opacity-60">
<span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-4 block">Next Level</span>
<h4 className="font-headline text-3xl font-bold text-surface-variant mb-6">Diamond Architect</h4>
<ul className="space-y-4 font-body text-sm text-on-surface-variant">
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-outline text-lg">lock</span>
                                Zero Gas Trading
                            </li>
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-outline text-lg">lock</span>
                                Oracle Governance Rights
                            </li>
<li className="flex items-center gap-3">
<span className="material-symbols-outlined text-outline text-lg">lock</span>
                                Early Alpha Access
                            </li>
</ul>
</div>
</div>
{/*  Incentive Feed (Bottom Area)  */}
<div className="mt-12 space-y-4">
<div className="flex items-center justify-between px-2">
<h3 className="font-label text-xs uppercase tracking-widest text-outline">Micro-Incentive Feed</h3>
<span className="text-[10px] mono-data text-primary animate-pulse">● LIVE STREAM</span>
</div>
<div className="glass-panel rounded-xl overflow-hidden divide-y divide-outline-variant/10">
<div className="p-3 flex items-center justify-between font-mono text-[11px]">
<span className="text-primary font-bold">+0.0042 NETH</span>
<span className="text-on-surface-variant uppercase">Neural Bonus</span>
<span className="text-outline">2m ago</span>
</div>
<div className="p-3 flex items-center justify-between font-mono text-[11px]">
<span className="text-primary font-bold">+0.0128 NETH</span>
<span className="text-on-surface-variant uppercase">Node Consensus</span>
<span className="text-outline">5m ago</span>
</div>
<div className="p-3 flex items-center justify-between font-mono text-[11px]">
<span className="text-secondary font-bold">+0.0009 NETH</span>
<span className="text-on-surface-variant uppercase">Ecosystem Tip</span>
<span className="text-outline">12m ago</span>
</div>
</div>
</div>
</section>
</div>
</main>
{/*  FAB  */}
<div className="fixed bottom-24 right-8 z-50">
<button className="w-14 h-14 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center text-on-primary-fixed shadow-[0_0_20px_rgba(0,240,255,0.4)] transition-transform hover:scale-110 active:scale-95">
<span className="material-symbols-outlined text-3xl">auto_awesome</span>
</button>
</div>
{/*  BottomNavBar  */}
<nav className="fixed bottom-0 left-0 right-0 z-50 glass-panel border-t-0 py-3 px-6">
<div className="max-w-md mx-auto flex justify-between items-center">
<Link to="/neural_portfolio_audit" className="flex flex-col items-center gap-1 group cursor-pointer">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">account_balance_wallet</span>
<span className="font-label text-[10px] text-on-surface-variant">Portfolio</span>
</Link>
<div className="flex flex-col items-center gap-1 group cursor-pointer">
<span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: '"FILL" 1' }}>stars</span>
<span className="font-label text-[10px] text-primary">Rewards</span>
</div>
<Link to="/oracle_finance_dashboard" className="flex flex-col items-center gap-1 group cursor-pointer">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">monitoring</span>
<span className="font-label text-[10px] text-on-surface-variant">Analytic</span>
</Link>
<div className="flex flex-col items-center gap-1 group cursor-pointer">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">storefront</span>
<span className="font-label text-[10px] text-on-surface-variant">Market</span>
</div>
<div className="flex flex-col items-center gap-1 group cursor-pointer">
<span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary transition-colors">psychology</span>
<span className="font-label text-[10px] text-on-surface-variant">Oracle</span>
</div>
</div>
</nav>

    </>
  );
}
